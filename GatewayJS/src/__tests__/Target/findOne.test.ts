import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockTarget, mockTrainData } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { ServiceImpl, ServiceInterface, collections } from "./common";

describe("Find one train data", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ServiceInterface;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new ServiceImpl(dbConnection);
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
	it("Should throw an error if train data is not found", async () => {
		try {
			await service.findById(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Shouldn't find the train data if provided id is wrong", async () => {
		await mockTrainData(dbConnection);
		try {
			await service.findById(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should find the train data if provided id is correct", async () => {
		const { _id } = await mockTarget(dbConnection);
		try {
			const result = await service.findById(_id);
			expect(result?._id.equals(_id)).to.be.true;
		} catch (err) {
			failTest(false, err);
		}
	});
});