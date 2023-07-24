import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockCrawler, mockPublication } from "../utils";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import NotFoundError from "../../models/errors/NotFoundError";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import ConflictError from "../../models/errors/ConflictError";
import { collections } from "./common";

describe("Update publication", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: IPublicationService;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new PublicationService(dbConnection);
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
	it("Should throw an error if provided crawler doesn't exist", async () => {
		const crawler = await mockCrawler(dbConnection, {
			active: false
		});
		const publication = await mockPublication(dbConnection, {
			crawlerId: crawler._id
		});
		try {
			await service.update(publication._id, {
				crawlerId: crawler._id,
				name: "New publication",
				url: "http://url.com"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should throw an error if provided crawler is disabled", async () => {
		try {
			await service.update(new ObjectId(52), {
				crawlerId: new ObjectId(42),
				name: "entity name",
				url: "http://url.com"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided data is invalid", async () => {
		const crawler = await mockCrawler(dbConnection);
		try {
			await service.update(new ObjectId(52), {
				crawlerId: crawler._id,
				name: null,
				url: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided publication doesn't exist", async () => {
		const crawler = await mockCrawler(dbConnection);
		try {
			await service.update(new ObjectId(4), {
				crawlerId: crawler._id,
				name: "New publication",
				url: "http://url.com"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should update if provided data is correct", async () => {
		const crawler = await mockCrawler(dbConnection);
		const publication = await mockPublication(dbConnection);
		try {
			await service.update(publication._id, {
				crawlerId: crawler._id,
				name: "New publication",
				url: "http://url.com"
			});
		} catch (err) {
			failTest(false, err);
		}
	});
});