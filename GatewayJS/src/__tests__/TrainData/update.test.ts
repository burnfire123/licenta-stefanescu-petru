import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockTrainData} from "../utils";
import { acquireDbConnection } from "../../setup";
import { ITrainDataService, TrainDataService } from "../../services/TrainDataService";
import { collections } from "./common";
import { mockArticle } from "../utils";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";


describe("Update train data", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ITrainDataService;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new TrainDataService(dbConnection);
	});
	after(async () => {
		return mongoConnection.close();
	});
	beforeEach(async () => {
		await cleanCollections(dbConnection, collections);
	});
	afterEach(async () => {
		await cleanCollections(dbConnection, collections);
	});
	it("Should throw an error if provided article is invalid", async () => {
		const trainData = await mockTrainData(dbConnection);
		try {
			await service.update(trainData._id, {
				paragraph: "Some sentence that comes from an article",
				labels: [{
					name: "happy",
					value: 1
				}],
				articleId: new ObjectId(52)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should fail if provided sentence doesn't appear in the provided article", async () => {
		const article = await mockArticle(dbConnection, {
			content: [
				"Sentence 1",
				"Sentence 2"
			]
		});
		const trainData = await mockTrainData(dbConnection, {
			articleId: article._id,
			paragraph: "Sentence 1",
			labels: [
				{
					"name": "happy",
					"value": 1
				}
			]
		});
		try {
			await service.update(trainData._id, {
				articleId: article._id,
				labels: [],
				paragraph: "Sentence 3"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError).not.instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided data is invalid", async () => {
		const article = await mockArticle(dbConnection, {
			content: ["Sentence 1"]
		});
		const trainData = await mockTrainData(dbConnection, {
			articleId: article._id
		});
		try {
			await service.update(trainData._id, {
				paragraph: "Sentence 1",
				labels: null,
				articleId: article._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided train data doesn't exist", async () => {
		const article = await mockArticle(dbConnection);
		try {
			await service.update(new ObjectId(52), {
				articleId: article._id,
				paragraph: article.content[0],
				labels: []
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should update if provided data is correct", async () => {
		const article = await mockArticle(dbConnection, {
			content: ["Sentence 1"]
		});
		const trainData = await mockTrainData(dbConnection, {
			articleId: article._id
		});
		try {
			await service.update(trainData._id, {
				paragraph: "Sentence 1",
				labels: [],
				articleId: article._id
			});
		} catch (err) {
			failTest(false, err);
		}
	});
});