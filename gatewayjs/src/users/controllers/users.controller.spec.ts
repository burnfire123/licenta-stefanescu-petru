import { faker } from "@faker-js/faker";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { findOneById, mockRole, mockUser } from "../../utils/test/testUtils";
import { UserStatus } from "../entities/user-status.entity";
import { User } from "../entities/user.entity";
import { IUserRepository } from "../repositories/interfaces/user.repository.interface";
import { UserRepository } from "../repositories/user.repository";
import { UsersModule } from "../users.module";
import { UsersController } from "./users.controller";

describe("UsersController", () => {
	let controller: UsersController;
	let databaseService: DatabaseService;
	let userRepository: IUserRepository;
	let app: INestApplication;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UsersModule],
		}).compile();

		controller = module.get<UsersController>(UsersController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		userRepository = module.get<IUserRepository>(UserRepository);
		app = module.createNestApplication();
	});
	afterAll(async () => {
		await databaseService.$disconnect();
		await app.close();
	});

	beforeEach(async () => {
		await databaseService.clearDatabase();
	});
	afterEach(async () => {
		await databaseService.clearDatabase();
	});
	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
	describe("Current user", () => {
		it("Should throw an error if provided token doesn't come from an user", async () => {
			await expect(
				controller.getCurrentUser(faker.string.alphanumeric(30)),
			).rejects.toThrowError(NotFoundException);
		});
		it("Should not show user's passwords", async () => {
			const user = await mockUser(databaseService);
			await expect(
				controller.getCurrentUser(`Bearer ${user.passwords[0].token}`),
			).resolves.not.toHaveProperty("passwords");
		});
	});
	describe("Login", () => {
		it("Should throw an error if provided username doesn't exist", async () => {
			await expect(
				controller.login({
					username: faker.internet.userName(),
					password: faker.internet.password(),
				}),
			).rejects.toThrowError(ConflictException);
		});
		it("Should throw an error if provided password doesn't exist for this user", async () => {
			const password = faker.internet.password();
			const username = faker.internet.userName();
			await mockUser(databaseService, {
				username,
				password,
			});
			await expect(
				controller.login({
					username,
					password: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided password is disabled", async () => {
			const username = faker.internet.userName();
			const password = faker.internet.password();
			const user = await mockUser(databaseService, {
				username,
				password,
			});
			await userRepository.deactivateAllUserPasswords(user.id);
			await expect(
				controller.login({
					username,
					password,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if user is disabled", async () => {
			const username = faker.internet.userName();
			const password = faker.internet.password();
			await mockUser(databaseService, {
				username,
				status: UserStatus.disabled,
				password,
			});
			await expect(
				controller.login({
					username,
					password,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should return user's token", async () => {
			const username = faker.internet.userName();
			const password = faker.internet.password();
			const user = await mockUser(databaseService, {
				username,
				password,
			});
			await expect(
				controller.login({
					username,
					password,
				}),
			).resolves.toEqual({
				token: user.passwords.at(0).token,
			});
		});
	});
	describe("Register", () => {
		it("Should throw an error if provided username exists on a user", async () => {
			const username = faker.internet.userName();
			await mockUser(databaseService, {
				username,
			});
			const role = await mockRole(databaseService);
			await expect(
				controller.register({
					firstName: faker.person.firstName(),
					lastName: faker.person.lastName(),
					password: faker.internet.password(),
					roleId: role.id,
					username,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided role doesn't exist", async () => {
			const username = faker.internet.userName();
			await mockUser(databaseService, {
				username,
			});
			await expect(
				controller.register({
					firstName: faker.person.firstName(),
					lastName: faker.person.lastName(),
					password: faker.internet.password(),
					roleId: faker.string.uuid(),
					username,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided role is disabled", async () => {
			const username = faker.internet.userName();
			const role = await mockRole(databaseService, {
				active: false,
			});
			await expect(
				controller.register({
					firstName: faker.person.firstName(),
					lastName: faker.person.lastName(),
					password: faker.internet.password(),
					roleId: role.id,
					username,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should register the user, with an active password that is hashed, and have an active user role assignment", async () => {
			const username = faker.internet.userName();
			const password = faker.internet.password();
			const role = await mockRole(databaseService);
			const result = await controller.register({
				firstName: faker.person.firstName(),
				lastName: faker.person.lastName(),
				password,
				roleId: role.id,
				username,
			});
			expect((result as any).passwords).toBeUndefined();
			expect(result.token).toBeTruthy();
			expect(result.roleAssignments).toHaveLength(1);
			expect(result.roleAssignments.at(0).active).toBe(true);
			expect(result.roleAssignments.at(0).roleId.toString()).toEqual(role.id);
		});
	});
	describe("Change password", () => {
		it("Should throw an error if provided username doesn't exist", async () => {
			await expect(
				controller.changePassword({
					username: faker.internet.userName(),
					oldPassword: faker.internet.password(),
					newPassword: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided old password doesn't exist", async () => {
			const user = await mockUser(databaseService);
			await expect(
				controller.changePassword({
					username: user.username,
					oldPassword: faker.internet.password(),
					newPassword: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided old password isn't active for the user", async () => {
			const password = faker.internet.password();
			const user = await mockUser(databaseService, {
				password,
			});
			await userRepository.deactivateAllUserPasswords(user.id);
			await expect(
				controller.changePassword({
					username: user.username,
					oldPassword: password,
					newPassword: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if user is disabled", async () => {
			const password = faker.internet.password();
			const user = await mockUser(databaseService, {
				status: UserStatus.disabled,
				password,
			});
			await expect(
				controller.changePassword({
					username: user.username,
					oldPassword: password,
					newPassword: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided passwords don't obey the password validation rules", async () => {
			const password = faker.internet.password({
				length: 5,
			});
			const user = await mockUser(databaseService, {
				password,
			});
			await expect(
				controller.changePassword({
					username: user.username,
					oldPassword: password,
					newPassword: faker.internet.password(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should change the password, by disabling all other passwords, and adding a new active password", async () => {
			const password = "aaAA123!@";
			const user = await mockUser(databaseService, {
				password,
			});
			await expect(
				controller.changePassword({
					username: user.username,
					oldPassword: password,
					newPassword: password,
				}),
			).resolves.toBeTruthy();
			const newUser = await findOneById<User>(
				userRepository,
				user.id,
			);
			expect(newUser.passwords).toHaveLength(2);
			expect(newUser.passwords.at(0).active).toBe(false);
			expect(newUser.passwords.at(1).active).toBe(true);
		});
	});
});
