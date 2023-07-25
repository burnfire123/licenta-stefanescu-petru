import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockArticle, mockCrawler, mockPublication } from "../utils";
import { acquireDbConnection } from "../../setup";
import NotFoundError from "../../models/errors/NotFoundError";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import ConflictError from "../../models/errors/ConflictError";
import { collections } from "./common";
import { ArticleService, IArticleService } from "../../services/ArticleService";

describe("Update article", () => {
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
	it("Should throw an error if article has no content", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		const article = await mockArticle(dbConnection, {
			publicationId: publication._id
		});
		try {
			await service.update(article._id, {
				name: "Article",
				content: [],
				url: "http://url.com",
				publicationId: publication._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
			expect(err.additionalData.type).to.eq("EMPTY_CONTENT");
		}
	});
	it("Should throw an error if provided publication doesn't exist", async () => {
		const article = await mockArticle(dbConnection);
		try {
			await service.update(article._id, {
				name: "",
				content: [],
				url: "",
				publicationId: new ObjectId(53)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided crawler is disabled", async () => {
		const crawler = await mockCrawler(dbConnection, {
			active: false
		});
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		const article = await mockArticle(dbConnection, {
			publicationId: publication._id
		});
		try {
			await service.update(article._id, {
				name: "Article",
				content: [],
				url: "http://url.com",
				publicationId: publication._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should throw an error if provided data is invalid", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		try {
			await service.update(new ObjectId(52), {
				name: "",
				content: [],
				url: "",
				publicationId: publication._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided article doesn't exist", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		try {
			await service.update(new ObjectId(4), {
				name: "Article",
				content: ["Sentence 1"],
				url: "http://url.com",
				publicationId: publication._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should update if provided data is correct", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		const article = await mockArticle(dbConnection, {
			publicationId: publication._id
		});
		try {
			await service.update(article._id, {
				name: "New publication",
				url: "http://url.com",
				content: ["Sentence 1"],
				publicationId: publication._id
			});
		} catch (err) {
			failTest(false, err);
		}
	});
});