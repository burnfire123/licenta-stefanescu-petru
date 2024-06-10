import { io, Socket } from "socket.io-client";
import { config } from "dotenv";
import { Axios } from "axios";
import { setTimeout } from "timers/promises";
import _ from "lodash";
import tf from "@tensorflow/tfjs";
import natural from "natural";

config();

const LEARNER_STATUS = {
	offline: "offline",
	idle: "idle",
	waiting_train_data: "waiting_train_data",
	training: "training"
}

/**
 * 
 * @param {Axios} httpClient 
 */
async function getLearnerConfig(httpClient, learnerId) {
	const { data, statusText } = await httpClient.get(`/learner/${learnerId}`);
	if (!data) {
		throw new Error(statusText);
	}
	return JSON.parse(data);
}

function validateLearnerConfig(config) {
	if (!("accepted_labels" in config)) {
		throw new Error("Missing config accepted_labels");
	}
	if (!("min_train_data_amount" in config)) {
		throw new Error("Missing config min_train_data_amount");
	}
}

function createHttpClient(host, httpPort, token) {
	return new Axios({
		baseURL: `http://${host}:${httpPort}`,
		headers: {
			Authorization: `Bearer ${token}`,
		}
	});
}

function createSocketClient(host, wsPort) {
	return io(`ws://${host}:${wsPort}/`);
}

/**
 * @param {Record<string, { id: string }>} data
 * @param {Record<"article" | "target" | "trainData", Map>} repositories 
 */
function handleAuthorizeSocketCallback(data, repositories) {
	const { articles, trainData, targets } = data;
	for (const article of articles) {
		repositories.article.set(article.id, article);
	}
	for (const td of trainData) {
		repositories.trainData.set(td.id, td);
	}
	for (const target of targets) {
		repositories.target.set(target.id, target);
	}
	console.log("Socket is authorized!");
}

/**
 * 
 * @param {Socket} socket 
 * @param {*} learnerId 
 * @param {*} token 
 * @param {Record<"article" | "target" | "trainData", Map>} repositories
 * @returns 
 */
function authorizeSocket(socket, learnerId, token, repositories) {
	return socket.emit("learnerConnection", {
		learnerId,
		token
	}, (data) => {
		handleAuthorizeSocketCallback(data, repositories);
	});
}

/**
 * 
 * @param {Socket} socket 
 * @param {Record<"article" | "target" | "trainData", Map>} repositories
 */
function registerEvents(socket, repositories) {
	socket.on("ARTICLE:CREATE", (data) => {
		console.log("Received new article", data.payload);
		repositories.article.set(data.payload.id, data.payload);
	});
	socket.on("ARTICLE:UPDATE", (data) => {
		console.log("Updated article", data.payload);
		repositories.article.set(data.payload.id, data.payload);
	});
	socket.on("ARTICLE:DELETE", (data) => {
		console.log("Deleted article", data.payload.id);
		repositories.article.delete(data.payload.id);
	});
	socket.on("TARGET:CREATE", (data) => {
		console.log("Received new target", data.payload);
		repositories.target.set(data.payload.id, data.payload);
	});
	socket.on("TARGET:UPDATE", (data) => {
		console.log("Updated target", data.payload);
		repositories.target.set(data.payload.id, data.payload);
	});
	socket.on("TARGET:DELETE", (data) => {
		console.log("Deleted target", data.payload.id);
		repositories.target.delete(data.payload.id);
	});
	socket.on("TRAIN_DATA:CREATE", (data) => {
		console.log("Received new train data", data.payload);
		repositories.trainData.set(data.payload.id, data.payload);
	});
	socket.on("TRAIN_DATA:UPDATE", (data) => {
		console.log("Updated training data", data.payload);
		repositories.trainData.set(data.payload.id, data.payload);
	});
	socket.on("TRAIN_DATA:DELETE", (data) => {
		console.log("Deleted training data", data.payload.id);
		repositories.trainData.delete(data.payload.id);
	});
}

/**
 * 
 * @param {Socket} socket 
 */
function sendLearnerStatus(socket, learnerId, status) {
	socket.emit("updateLearnerStatus", {
		learnerId,
		status
	});
}

function prepareTraining({
	vocabularySize,
	embeddingSize,
	maxInputSize
}) {
	const model = tf.sequential();
	model.add(tf.layers.embedding({
		inputDim: vocabularySize + 1,
		outputDim: embeddingSize,
		inputLength: maxInputSize,
	}));
	model.add(tf.layers.flatten());
	model.add(tf.layers.dense({ units: 32, activation: 'relu' }));
	model.add(tf.layers.dense({ units: 16, activation: 'softmax' }));
	model.add(tf.layers.dense({ units: 2, activation: 'softmax' }));
	model.compile({
		loss: 'categoricalCrossentropy',
		optimizer: 'adam',
		metrics: ['accuracy']
	});
	const tokenizer = new natural.WordTokenizer({
	});
	return {
		model, tokenizer
	};
}

function createVocabulary() {
	let count = 0;
	const tokenMap = new Map();
	function addToVocabulary(token) {
		if (tokenMap.has(token)) {
			return;
		}
		tokenMap.set(token, ++count);
	}
	function getTokenValue(token) {
		if (!tokenMap.has(token)) {
			throw new Error("Token not in the vocabulary!");
		}
		return tokenMap.get(token);
	}
	/**
	 * 
	 * @param {string[]} arr 
	 * @returns 
	 */
	function transformWordArrayToSequence(arr) {
		return arr.map(token => getTokenValue(token));
	}
	/**
	 * 
	 * @param {string[]} arr 
	 */
	function enrichVocabulary(arr) {
		for (const token of arr) {
			addToVocabulary(token);
		}
	}

	return {
		enrichVocabulary,
		transformWordArrayToSequence
	};
}

/**
 * 
 * @param {Array} arr 
 * @param {number} size 
 */
function padArray(arr, size) {
	if (arr.length >= size) {
		return arr;
	}
	const newArr = [...arr];
	for (let i = arr.length; i < size; i++) {
		newArr.push(0);
	}
	return newArr;
}

/**
 * 
 * @param {string} text 
 * @param {natural.WordTokenizer} tokenizer 
 * @returns 
 */
function tokenizeAndRemoveDiacritics(text, tokenizer) {
	return tokenizer.tokenize(text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase());
}

function makePrediction(model, vocabulary, tokenizer, MAX_INPUT_SIZE, text) {
	const mockTokenizedParagraph = tokenizeAndRemoveDiacritics(text, tokenizer);
	vocabulary.enrichVocabulary(mockTokenizedParagraph);
	const mockSequence = padArray(vocabulary.transformWordArrayToSequence(mockTokenizedParagraph), MAX_INPUT_SIZE);
	const mockXs = tf.tensor2d(mockSequence, [1, MAX_INPUT_SIZE]);
	console.log(text, model.predict(mockXs).toString());
}

/**
 * 
 * @param {Record<"article" | "target" | "trainData", Map>} repositories 
 * @param {*} config 
 * @param {Socket} socket
 */
async function learnerBusyLoop(repositories, config, socket, learnerId) {
	const MAX_INPUT_SIZE = 100, VOCABULARY_SIZE = 2000, EMBEDDING_SIZE = 8;
	const { model, tokenizer } = prepareTraining({
		embeddingSize: EMBEDDING_SIZE,
		maxInputSize: MAX_INPUT_SIZE,
		vocabularySize: VOCABULARY_SIZE
	});
	const vocabulary = createVocabulary();
	while (true) {
		sendLearnerStatus(socket, learnerId, LEARNER_STATUS.idle);
		await setTimeout(1500);
		const { min_train_data_amount, accepted_labels } = config;
		const currentTrainData = Array.from(repositories.trainData.values()).flat().filter((td) => {
			const { labels } = td;
			if (Object.keys(labels).length !== accepted_labels.length) {
				return false;
			}
			if (_.intersection(Object.keys(labels), accepted_labels).length !== accepted_labels.length) {
				return false;
			}
			return true;
		});
		if (currentTrainData.length <= min_train_data_amount) {
			console.warn(`Not enough training data. Waiting for more. Current: ${currentTrainData.length}. Required: ${min_train_data_amount}`);
			sendLearnerStatus(socket, learnerId, LEARNER_STATUS.waiting_train_data);
			await setTimeout(1500);
		} else {
			sendLearnerStatus(socket, learnerId, LEARNER_STATUS.training);
			const paragraphsSequencesAndLabels = currentTrainData.map(td => {
				const tokenizedParagraph = tokenizeAndRemoveDiacritics(td.paragraph, tokenizer);
				vocabulary.enrichVocabulary(tokenizedParagraph);
				const sequence = padArray(vocabulary.transformWordArrayToSequence(tokenizedParagraph), MAX_INPUT_SIZE);
				return {
					labels: td.labels,
					tokenizedParagraph,
					sequence
				};
			});
			const paddedSequences = paragraphsSequencesAndLabels.map(elem => elem.sequence);
			const labels = paragraphsSequencesAndLabels.map(elem => Object.values(elem.labels).map(value => +value));
			const xs = tf.tensor2d(paddedSequences, [paddedSequences.length, MAX_INPUT_SIZE]);
			const ys = tf.tensor2d(labels, [labels.length, labels[0].length], "int32");
			const result = await model.fit(xs, ys, {
				epochs: 2,
				validationSplit: 0.2
			});
			console.log(result);
			makePrediction(model, vocabulary, tokenizer, MAX_INPUT_SIZE, "Reforma fiscală propusă de guvern va afecta în mod semnificativ veniturile cetățenilor de rând.");
			makePrediction(model, vocabulary, tokenizer, MAX_INPUT_SIZE, "Partidul de opoziție critică strategia de sănătate publică adoptată recent de autorități, argumentând că nu este eficientă.");
			makePrediction(model, vocabulary, tokenizer, MAX_INPUT_SIZE, "Astăzi este o zi minunată, perfectă pentru o plimbare în parc și pentru a te bucura de natură.");
			makePrediction(model, vocabulary, tokenizer, MAX_INPUT_SIZE, "Am primit vești excelente despre admiterea la facultatea dorită, iar familia mea este extrem de bucuroasă pentru mine.");
		}
	}
}

async function main() {
	const { HOST, WS_PORT, HTTP_PORT, LEARNER_TOKEN, LEARNER_ID } = process.env;
	const sio = createSocketClient(HOST, WS_PORT);
	const httpClient = createHttpClient(HOST, HTTP_PORT, LEARNER_TOKEN);
	const { configs: learnerConfigs } = await getLearnerConfig(httpClient, LEARNER_ID);
	learnerConfigs.accepted_labels = learnerConfigs.accepted_labels.split(",");
	validateLearnerConfig(learnerConfigs);
	const repositories = {
		article: new Map(),
		trainData: new Map(),
		target: new Map(),
	};
	authorizeSocket(sio, LEARNER_ID, LEARNER_TOKEN, repositories);
	registerEvents(sio, repositories);
	await learnerBusyLoop(repositories, learnerConfigs, sio, LEARNER_ID);
}

main().catch(console.error);