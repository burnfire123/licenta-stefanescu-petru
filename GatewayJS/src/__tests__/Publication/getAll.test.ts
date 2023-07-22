import { Db, MongoClient } from "mongodb";
import { EntityName } from "../../models/EntityName";
import { cleanCollections, mockPublication } from "../utils";
import { acquireDbConnection } from "../../setup";
import { IPublicationService, PublicationService } from "../../services/PublicationService";
import { cleanCollection } from "../utils";
import { expect } from "chai";

describe("Find one publication", () => {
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
	it("Should not find any elements at first", async () => {
		const results = await service.getAll();
		expect(results.length).to.eq(0);
	});
	it("Should find one element if it is inserted", async () => {
		await mockPublication(dbConnection);
		const results = await service.getAll();
		expect(results.length).to.eq(1);
	});
	it("Should not find an element if it is deleted", async () => {
		await cleanCollection(dbConnection, entityName);
		const results = await service.getAll();
		expect(results.length).to.eq(0);
	});
});