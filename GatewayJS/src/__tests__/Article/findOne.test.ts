import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockArticle } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { collections } from "./common";
import { ArticleService, IArticleService } from "../../services/ArticleService";

describe("Find one article", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: IArticleService;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new ArticleService(dbConnection);
	});
	after(async () => {
		return mongoConnection.close();
	});
	beforeEach(async () => {
		return cleanCollections(dbConnection, collections);
	});
	afterEach(async () => {
		return cleanCollections(dbConnection, collections);
	});
	it("Should throw an error if article is not found", async () => {
		try {
			await service.findById(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Shouldn't find the article if provided id is wrong", async () => {
		await mockArticle(dbConnection);
		try {
			await service.findById(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should find the article if provided id is correct", async () => {
		const { _id } = await mockArticle(dbConnection);
		try {
			const result = await service.findById(_id);
			expect(result?._id.equals(_id)).to.be.true;
		} catch (err) {
			failTest(false);
		}
	});
});