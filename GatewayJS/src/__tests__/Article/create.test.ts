import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, getAll, mockCrawler, mockPublication } from "../utils";
import { acquireDbConnection } from "../../setup";
import { Publication } from "../../models/Publication";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";
import ValidationError from "../../models/errors/ValidationError";
import { collections, entityName } from "./common";
import { ArticleService, IArticleService } from "../../services/ArticleService";

describe("Create article", () => {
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
		try {
			await service.create({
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
		try {
			await service.create({
				name: "Article",
				content: ["Sentence 1"],
				url: "http://url.com",
				publicationId: new ObjectId(53)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if publication's crawler is disabled", async () => {
		const crawler = await mockCrawler(dbConnection, {
			active: false
		});
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		try {
			await service.create({
				name: "Article",
				content: [],
				url: "",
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
			await service.create({
				publicationId: publication._id,
				name: "",
				content: [],
				url: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create the article if all data is valid", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		const result = await service.create({
			publicationId: publication._id,
			name: "Article",
			content: ["Sentence 1"],
			url: "http://www.url.com/"
		});
		expect(result.name).to.eq("Article");
		const all = await getAll<Publication>(dbConnection, entityName);
		expect(all.length).to.eq(1);
	});
});