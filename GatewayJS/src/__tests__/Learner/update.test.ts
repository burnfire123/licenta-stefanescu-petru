import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, mockLearner, mockUser } from "../utils";
import { acquireDbConnection } from "../../setup";
import NotFoundError from "../../models/errors/NotFoundError";
import ValidationError from "../../models/errors/ValidationError";
import { expect } from "chai";
import { ServiceImpl, ServiceInterface, collections, mockEntity } from "./common";

describe("Update learner", () => {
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
		const learner = await mockLearner(dbConnection);
		try {
			await service.update(learner._id, {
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
		const learner = await mockLearner(dbConnection);
		try {
			await service.update(learner._id, {
				active: null,
				configs: null,
				userId: user._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided learner doesn't exist", async () => {
		const user = await mockUser(dbConnection);
		try {
			await service.update(new ObjectId(4), {
				active: false,
				configs: [],
				userId: user._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should update if provided data is correct", async () => {
		const user = await mockUser(dbConnection);
		const learner = await mockEntity(dbConnection);
		try {
			const result = await service.update(learner._id, {
				active: true,
				configs: [],
				userId: user._id
			});
			expect(result).to.exist;
			expect(result.userId.equals(user._id)).to.be.true;
		} catch (err) {
			failTest(false, err);
		}
	});
});