import { Db, MongoClient } from "mongodb";
import { cleanCollections, failTest, mockUser } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import NotFoundError from "../../models/errors/NotFoundError";
import { UserStatus } from "../../models/User";
import PasswordUtils from "../../services/operations/User/PasswordUtils";

describe("Find user by token", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ServiceInterface;
	const passwordUtils = new PasswordUtils();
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
	it("Should throw an error if no token is provided", async () => {
		try {
			await service.findUserByToken(null);
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided token doesn't exist on any user", async () => {
		try {
			await service.findUserByToken("tokeninexistent");
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should return the found user if he has the searched token", async () => {
		await mockUser(dbConnection, {
			username: "username",
			status: UserStatus.active,
			passwords: [
				{
					value: passwordUtils.generatePasswordHash("parola"),
					active: true,
					token: "un token"
				}
			]
		});
		try {
			const user = await service.findUserByToken("un token");
			expect(user).to.exist;
			expect(user.username).to.eq("username");
		} catch (err) {
			failTest(false, err);
		}
	});
});