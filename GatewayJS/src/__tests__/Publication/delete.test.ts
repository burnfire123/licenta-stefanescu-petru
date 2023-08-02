import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, getAll, mockPublication } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import NotFoundError from "../../models/errors/NotFoundError";
import { Entity, ServiceImpl, ServiceInterface, collections, entityName } from "./common";

describe("Delete publication", () => {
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
		return cleanCollections(dbConnection, collections);
	});
	afterEach(async () => {
		return cleanCollections(dbConnection, collections);
	});
	it("Should throw an error if publication is not found", async () => {
		try {
			await service.delete(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Shouldn't find the publication if provided id is wrong", async () => {
		await mockPublication(dbConnection);
		try {
			await service.delete(new ObjectId(53));
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should find the publication if provided id is correct and delete it", async () => {
		const { _id } = await mockPublication(dbConnection);
		try {
			const result = await service.delete(_id);
			expect(result?._id.equals(_id)).to.be.true;
			expect((await getAll<Entity>(dbConnection, entityName)).length).to.eq(0);
			await service.delete(_id);
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
});