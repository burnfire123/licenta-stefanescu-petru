import { Db, MongoClient, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, failTest, getAll, mockCrawler } from "../utils";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { Publication } from "../../models/Publication";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";
import ValidationError from "../../models/errors/ValidationError";

describe("Create publication", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: IPublicationService;
	const entityName: EntityName = "publication";
	const collections: EntityName[] = [entityName, "crawler"];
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
		try {
			await service.create({
				crawlerId: new ObjectId(53),
				name: undefined,
				url: undefined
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
		try {
			await service.create({
				crawlerId: crawler._id,
				name: undefined,
				url: undefined,
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should throw an error if provided data is invalid", async () => {
		const crawler = await mockCrawler(dbConnection);
		try {
			await service.create({
				crawlerId: crawler._id,
				name: undefined,
				url: undefined,
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create the publication if all data is valid", async () => {
		const crawler = await mockCrawler(dbConnection);
		const result = await service.create({
			crawlerId: crawler._id,
			name: "Adevarul",
			url: "https://www.adevarul.ro/",
		});
		expect(result).to.not.be.a("Publication");
		const all = await getAll<Publication>(dbConnection, entityName);
		expect(all.length).to.eq(1);
	});
});