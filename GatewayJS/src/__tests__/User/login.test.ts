import { Db, MongoClient } from "mongodb";
import { cleanCollections, failTest } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import { mockUser } from "../utils";
import PasswordUtils from "../../services/operations/User/PasswordUtils";
import { UserStatus } from "../../models/User";

describe("Login user", () => {
	let mongoConnection: MongoClient;
	let dbConnection: Db;
	let service: ServiceInterface;
	let passwordUtils: PasswordUtils;
	before(async () => {
		mongoConnection = await acquireDbConnection();
		dbConnection = mongoConnection.db(process.env.MONGO_DB);
		service = new ServiceImpl(dbConnection);
		passwordUtils = new PasswordUtils();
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
	it("Should throw an error if username isn't provided", async () => {
		try {
			await service.login({
				username: null,
				password: "cevaParola123"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if password isn't provided", async () => {
		try {
			await service.login({
				username: "usernameDeUtilizator",
				password: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if username doesn't exist", async () => {
		try {
			await service.login({
				username: "usernameDeUtilizatorInexistent",
				password: "parolaValida123"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if no active password is found", async () => {
		await mockUser(dbConnection, {
			username: "username",
			passwords: [
				{
					value: "blabla",
					active: false,
					token: "un token"
				}
			]
		});
		try {
			await service.login({
				username: "username",
				password: "parolaValida123"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if provided password doesn't match the DB password", async () => {
		await mockUser(dbConnection, {
			username: "username",
			passwords: [
				{
					value: passwordUtils.generatePasswordHash("parola"),
					active: true,
					token: "un token"
				}
			]
		});
		try {
			await service.login({
				username: "username",
				password: "parolaDiferita"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should return the token corresponding to the user active password", async () => {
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
			const { token } = await service.login({
				username: "username",
				password: "parola"
			});
			expect(token).to.eq("un token");
		} catch (err) {
			failTest(false, err);
		}
	});
});