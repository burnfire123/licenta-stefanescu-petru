import { Db, MongoClient } from "mongodb";
import { cleanCollections, mockTrainData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { cleanCollection } from "../utils";
import { expect } from "chai";
import { ITrainDataService, TrainDataService } from "../../services/TrainDataService";
import { collections, entityName } from "./common";

describe("Get all train data", () => {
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
	it("Should not find any elements at first", async () => {
		const results = await service.getAll();
		expect(results.length).to.eq(0);
	});
	it("Should find one element if it is inserted", async () => {
		await mockTrainData(dbConnection);
		const results = await service.getAll();
		expect(results.length).to.eq(1);
	});
	it("Should not find an element if it is deleted", async () => {
		await cleanCollection(dbConnection, entityName);
		const results = await service.getAll();
		expect(results.length).to.eq(0);
	});
});