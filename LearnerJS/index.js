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
		inputLength: maxInputSize + 1,
	}));
	model.add(tf.layers.flatten());
	model.add(tf.layers.dense({ units: 16, activation: 'relu' }));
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
 * @param {string} text 
 * @param {natural.WordTokenizer} tokenizer 
 * @returns 
 */
function tokenizeAndRemoveDiacritics(text, tokenizer) {
	return tokenizer.tokenize(text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase());
}

/**
 * 
 * @param {Record<"article" | "target" | "trainData", Map>} repositories 
 * @param {*} config 
 * @param {Socket} socket
 */
async function learnerBusyLoop(repositories, config, socket, learnerId) {
	const { model, tokenizer } = prepareTraining({
		embeddingSize: 8,
		maxInputSize: 100,
		vocabularySize: 1000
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
				const sequence = vocabulary.transformWordArrayToSequence(tokenizedParagraph);
				return {
					labels: td.labels,
					tokenizedParagraph,
					sequence
				};
			});
			console.log(paragraphsSequencesAndLabels);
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