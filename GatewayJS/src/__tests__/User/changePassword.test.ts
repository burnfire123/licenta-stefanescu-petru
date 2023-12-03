import { Db, MongoClient } from "mongodb";
import { cleanCollections, failTest, findOneById, mockUser } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import PasswordUtils from "../../services/operations/User/PasswordUtils";
import { User } from "../../models/User";

describe("Change user password", () => {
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
			await service.changePassword({
				username: null,
				oldPassword: "",
				newPassword: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if oldPassword isn't provided", async () => {
		try {
			await service.changePassword({
				username: "",
				oldPassword: null,
				newPassword: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if newPassword isn't provided", async () => {
		try {
			await service.changePassword({
				username: "",
				oldPassword: "",
				newPassword: null
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if oldPassword is invalid", async () => {
		try {
			await service.changePassword({
				username: "user",
				oldPassword: "scurt",
				newPassword: ""
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if newPassword is invalid", async () => {
		try {
			await service.changePassword({
				username: "user",
				oldPassword: "parolaAcceptata123",
				newPassword: "scurt"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if username isn't found", async () => {
		try {
			await service.changePassword({
				username: "userInexistent",
				oldPassword: "oldPass123",
				newPassword: "newPass123"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if there is no active password found", async () => {
		await mockUser(dbConnection, {
			username: "username",
			passwords: [
				{
					value: passwordUtils.generatePasswordHash("blabla123"),
					active: false,
					token: "un token"
				}
			]
		});
		try {
			await service.changePassword({
				username: "username",
				oldPassword: "blabla123",
				newPassword: "newPass123"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if oldPassword doesn't match the current password", async () => {
		await mockUser(dbConnection, {
			username: "username",
			passwords: [
				{
					value: passwordUtils.generatePasswordHash("blabla123"),
					active: true,
					token: "un token"
				}
			]
		});
		try {
			await service.changePassword({
				username: "username",
				oldPassword: "blabla12345",
				newPassword: "newPass"
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should renew the password otherwise. Disable all previous passwords and have only one password active.", async () => {
		const user = await mockUser(dbConnection, {
			username: "username",
			passwords: [
				{
					value: passwordUtils.generatePasswordHash("blabla123"),
					active: true,
					token: "un token"
				}
			]
		});
		try {
			const token = await service.changePassword({
				username: "username",
				oldPassword: "blabla123",
				newPassword: "newPass123"
			});
			expect(token).to.not.eq("un token");
			const { passwords } = await findOneById<User>(dbConnection, "user", user._id);
			expect(passwords.length).to.eq(2);
			expect(passwords.filter(pass => !pass.active).length).to.eq(1);
			const currentPassword = passwords[1];
			expect(currentPassword.active).to.be.true;
			expect(currentPassword.value).to.not.eq("blabla123");
			expect(currentPassword.token).to.not.eq("un token");
		} catch (err) {
			failTest(false, err);
		}
	});
});