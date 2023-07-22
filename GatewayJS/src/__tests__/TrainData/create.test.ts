import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, failTest, mockArticle } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ITrainDataService, TrainDataService } from "../../services/TrainDataService";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ValidationError from "../../models/errors/ValidationError";
import ConflictError from "../../models/errors/ConflictError";

describe("Create train data", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ITrainDataService;
	const entityName: EntityName = "trainData";
	const collections: EntityName[] = [entityName, "crawler"];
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
	it("Should fail if provided article is not found", async () => {
		try {
			await service.create({
				articleId: new ObjectId(53),
				sentence: "",
				labels: []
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
		try {
			await service.create({
				articleId: article._id,
				labels: [],
				sentence: "Sentence 3"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should fail if provided data is invalid", async () => {
		const article = await mockArticle(dbConnection);
		try {
			await service.create({
				articleId: article._id,
				sentence: null,
				labels: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create the train data if everything is okay", async () => {
		const article = await mockArticle(dbConnection, {
			content: ["Sentence 1"]
		});
		try {
			const result = await service.create({
				articleId: article._id,
				sentence: "Sentence 1",
				labels: [{
					name: "Liberal",
					value: 0
				}]
			});
			expect(result.articleId).to.eq(article._id);
		} catch (err) {
			failTest(false);
		}
	});
});