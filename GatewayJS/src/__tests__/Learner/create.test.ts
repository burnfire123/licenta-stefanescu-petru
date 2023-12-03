import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, getAll, mockUser } from "../utils";
import { acquireDbConnection } from "../../setup";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import { Entity, ServiceImpl, ServiceInterface, collections, entityName } from "./common";
import NotFoundError from "../../models/errors/NotFoundError";

describe("Create learner", () => {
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
	it("Should throw an error if provided user doesn't exist", async () => {
		try {
			await service.create({
				active: true,
				configs: [],
				userId: new ObjectId(53)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided data is invalid", async () => {
		const user = await mockUser(dbConnection);
		try {
			await service.create({
				active: null,
				configs: null,
				userId: user._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should create the learner if all data is valid", async () => {
		const user = await mockUser(dbConnection);
		const result = await service.create({
			active: true,
			configs: [],
			userId: user._id
		});
		expect(result).to.exist;
		expect(result.userId.equals(user._id)).to.be.true;
		const all = await getAll<Entity>(dbConnection, entityName);
		expect(all.length).to.eq(1);
	});
});