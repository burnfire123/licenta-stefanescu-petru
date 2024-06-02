import { faker } from "@faker-js/faker";
import { INestApplication, UnauthorizedException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";
import { mockLearner, mockPermission, mockRole, mockRolePermission, mockUser, mockUserRole } from "../../utils/test/testUtils";
import { LearnersModule } from "../learners.module";
import { ILearnerService } from "./interfaces/learner.service.interface";
import { LearnerService } from "./learner.service";

describe("LearnersService", () => {
	let service: ILearnerService;
	let databaseService: DatabaseService;
	let app: INestApplication;
	let userRepository: IUserRepository;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [LearnersModule],
		}).compile();

		service = module.get<ILearnerService>(LearnerService);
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
	})

	describe("Authorize learner", () => {
		it("Should throw an error if learner isn't found", async () => {
			const user = await mockUser(databaseService);
			await expect(
				service.authorizeLearner({
					learnerId: faker.string.uuid(),
					token: user.passwords.at(-1).token,
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if learner isn't active", async () => {
			const user = await mockUser(databaseService);
			const learner = await mockLearner(databaseService, {
				active: false,
			});
			await expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: user.passwords.at(-1).token,
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if a user token isn't found", async () => {
			const learner = await mockLearner(databaseService);
			await expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: faker.string.sample(),
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if a user has that token, but the associated password isn't active", async () => {
			const user = await mockUser(databaseService);
			await userRepository.deactivateAllUserPasswords(user.id);
			const learner = await mockLearner(databaseService, {
				currentUser: user
			});
			expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: user.passwords.at(-1).token,
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if user doesn't have learner.* permission", async () => {
			const user = await mockUser(databaseService);
			const learner = await mockLearner(databaseService, {
				currentUser: user,
			});
			await expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: user.passwords.at(-1).token,
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should throw an error if learner isn't offline", async () => {
			const permission = await mockPermission(databaseService, {
				name: "learner.*",
			});
			const role = await mockRole(databaseService);
			await mockRolePermission(databaseService, {
				roleId: role.id,
				permissionId: permission.id,
			});
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: role.id,
			});
			const learner = await mockLearner(databaseService, {
				currentUser: user,
				status: "idle",
			});
			await expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: user.passwords.at(-1).token,
				}),
			).rejects.toThrow(UnauthorizedException);
		});
		it("Should return nothing otherwise", async () => {
			const permission = await mockPermission(databaseService, {
				name: "learner.*",
			});
			const role = await mockRole(databaseService);
			await mockRolePermission(databaseService, {
				roleId: role.id,
				permissionId: permission.id,
			});
			const user = await mockUser(databaseService);
			await mockUserRole(databaseService, {
				userId: user.id,
				roleId: role.id,
			});
			const learner = await mockLearner(databaseService, {
				currentUser: user,
			});
			await expect(
				service.authorizeLearner({
					learnerId: learner.id,
					token: user.passwords.at(-1).token,
				}),
			).resolves.toBeUndefined();
		});
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
