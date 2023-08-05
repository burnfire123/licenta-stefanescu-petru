import { Db, MongoClient, ObjectId } from "mongodb";
import { cleanCollections, failTest, findRole, getAll, mockUser } from "../utils";
import { acquireDbConnection } from "../../setup";
import { ServiceImpl, ServiceInterface, collections } from "./common";
import { expect } from "chai";
import ValidationError from "../../models/errors/ValidationError";
import UserExistsError from "../../models/errors/UserExistsError";
import NotFoundError from "../../models/errors/NotFoundError";
import ConflictError from "../../models/errors/ConflictError";
import { UserRole } from "../../models/User";

describe("Register user", () => {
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
	it("Should throw an error if provided data isn't valid", async () => {
		try {
			await service.register({
				firstName: "",
				lastName: "",
				username: "",
				password: "",
				roleId: new ObjectId(53)
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ValidationError);
		}
	});
	it("Should throw an error if a user having this username already exists", async () => {
		const user = await mockUser(dbConnection, {
			username: "username123"
		});
		try {
			await service.register({
				firstName: "Firstname",
				lastName: "Lastname",
				username: user.username,
				password: "password123",
				roleId: new ObjectId
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(UserExistsError);
		}
	});
	it("Should throw an error if provided role doesn't exist", async () => {
		try {
			await service.register({
				firstName: "Firstname",
				lastName: "Lastname",
				username: "username123",
				password: "password123",
				roleId: new ObjectId
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(NotFoundError);
		}
	});
	it("Should throw an error if provided role is disabled", async () => {
		const disabledAdminRole = await findRole(dbConnection, {
			name: "admin",
			active: false
		});
		try {
			await service.register({
				firstName: "Firstname",
				lastName: "Lastname",
				username: "username123",
				password: "password123",
				roleId: disabledAdminRole._id
			});
			failTest();
		} catch (err) {
			expect(err).instanceOf(ConflictError);
		}
	});
	it("Should create a new user. Expect to have 1 active password entry with a token and a password value that is encrypted, 1 active role assignment", async () => {
		const adminRole = await findRole(dbConnection, { name: "admin", active: true });
		try {
			const result = await service.register({
				firstName: "Firstname",
				lastName: "Lastname",
				username: "username123",
				password: "password123",
				roleId: adminRole._id
			});
			expect(result).to.exist;
			expect(result.passwords.length).to.eq(1);
			const roles = await getAll<UserRole>(dbConnection, "userRole");
			expect(roles.length).to.eq(1);
			const [password] = result.passwords;
			expect(password.active).to.be.true;
			expect(password.token).to.exist;
			expect(password.value).to.not.eq("password123");
			const [roleAssignment] = roles;
			expect(roleAssignment.active).to.be.true;
			expect(roleAssignment.roleId.equals(adminRole._id)).to.be.true;
		} catch (err) {
			failTest(false, err);
		}
	});
});