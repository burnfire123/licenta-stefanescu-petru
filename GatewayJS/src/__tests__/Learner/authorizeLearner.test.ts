import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, findRole, mockLearner, mockUser, mockUserRole } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";
import { UserStatus } from "../../models/User";
import PasswordUtils from "../../services/operations/User/PasswordUtils";

describe("Authorize learner test", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ServiceInterface;
	const passwordUtils: PasswordUtils = new PasswordUtils();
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
	it("Should throw an error if provided data is invalid", async () => {
		try {
			await service.authorizeLearner({
				learnerId: null,
				token: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided Learner doesn't exist", async () => {
		try {
			await service.authorizeLearner({
				learnerId: new ObjectId(53),
				token: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
			expect(err?.msg).to.eq("learner not found.");
		}
	});
	it("Should throw an error if provided Learner is disabled", async () => {
		const learner = await mockLearner(dbConnection, {
			active: false
		});
		try {
			await service.authorizeLearner({
				learnerId: learner._id,
				token: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should throw an error if provided User token doesn't exist", async () => {
		const user = await mockUser(dbConnection, {
			status: UserStatus.active,
			passwords: [
				{
					active: true,
					value: passwordUtils.generatePasswordHash("password"),
					token: passwordUtils.generateToken()
				}
			]
		});
		const learner = await mockLearner(dbConnection, {
			userId: user._id
		});
		try {
			await service.authorizeLearner({
				learnerId: learner._id,
				token: "blabla"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided User token exists, but it's disabled", async () => {
		const token = passwordUtils.generateToken();
		const user = await mockUser(dbConnection, {
			status: UserStatus.active,
			passwords: [
				{
					active: false,
					value: passwordUtils.generatePasswordHash("password"),
					token
				}
			]
		});
		const learner = await mockLearner(dbConnection, {
			userId: user._id
		});
		try {
			await service.authorizeLearner({
				learnerId: learner._id,
				token
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided User token exists, it is active, but User isn't active", async () => {
		const token = passwordUtils.generateToken();
		const user = await mockUser(dbConnection, {
			status: UserStatus.disabled,
			passwords: [
				{
					active: true,
					value: passwordUtils.generatePasswordHash("password"),
					token
				}
			]
		});
		const learner = await mockLearner(dbConnection, {
			userId: user._id
		});
		try {
			await service.authorizeLearner({
				learnerId: learner._id,
				token
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it(`Should throw an error if provided User exists, but he doesn't have "learner.*" permission`, async () => {
		const token = passwordUtils.generateToken();
		const user = await mockUser(dbConnection, {
			status: UserStatus.active,
			passwords: [
				{
					active: true,
					value: passwordUtils.generatePasswordHash("password"),
					token
				}
			]
		});
		// We assume the "normal" role doesn't have this permission
		const role = await findRole(dbConnection, {
			name: "normal",
			active: true
		});
		await mockUserRole(dbConnection, {
			userId: user._id,
			roleId: role._id
		});
		const learner = await mockLearner(dbConnection, {
			userId: user._id
		});
		try {
			await service.authorizeLearner({
				learnerId: learner._id,
				token
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
});