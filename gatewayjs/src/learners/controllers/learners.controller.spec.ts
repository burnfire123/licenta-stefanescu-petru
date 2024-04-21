import { faker } from "@faker-js/faker";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { DatabaseService } from "../../database/database.service";
import { UserStatus } from "../../users/entities/user-status.entity";
import { User } from "../../users/entities/user.entity";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockLearner, mockUser } from "../../utils/test/testUtils";
import { LearnersModule } from "../learners.module";
import { ILearnerRepository } from "../repositories/interfaces/learner.repository.interface";
import { LearnerRepository } from "../repositories/learner.repository";
import { LearnerController } from "./learners.controller";

describe(LearnerController.name, () => {
	let controller: LearnerController;
	let databaseService: DatabaseService;
	let learnerRepository: ILearnerRepository;
	let app: INestApplication;
	let userRepository: IUserRepository;
	const mockEntity = mockLearner;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [LearnersModule],
		}).compile();

		controller = module.get<LearnerController>(LearnerController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		learnerRepository = module.get<ILearnerRepository>(LearnerRepository);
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

	describe("Create", () => {
		it("Should throw an error if no current user is provided", async () => {
			await expect(
				controller.create({
					currentUser: null,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided user doesn't exist", async () => {
			const currentUser = await mockUser(databaseService);
			currentUser.id = faker.string.uuid();
			await expect(
				controller.create({
					currentUser,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided data is invalid", async () => {
			const user = await mockUser(databaseService);
			await expect(
				controller.create({
					active: "bool" as unknown as boolean,
					currentUser: user,
				}),
			).rejects.toThrow();
		});
		it("Shouldn't create the learner if provided currentUser isn't active", async () => {
			const user = await mockUser(databaseService, {
				status: UserStatus.disabled,
			});
			await expect(
				controller.create({
					currentUser: user,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should create the learner if provided data is correct", async () => {
			const user = await mockUser(databaseService);
			const result = await controller.create({
				currentUser: user,
			});
			expect(result).toMatchObject({
				active: true,
			});
			expect(Object.keys(result.configs)).toHaveLength(0);
			expect(result.user.id).toEqual(user.id);
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if learner is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the learner if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the learner if provided id is correct", async () => {
			const { id } = await mockEntity(databaseService);
			await expect(controller.findById(id)).resolves.toBeTruthy();
		});
	});
	describe("Get all", () => {
		it("Should not find any elements at first", async () => {
			await expectControllerToNotFindAnyElements(controller);
		});
		it("Should find one element if it is inserted", async () => {
			await mockEntity(databaseService);
			const results = await controller.getAll();
			expect(results).toHaveLength(1);
			expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
		});
		it("Should not find an element if it is deleted", async () => {
			await expectControllerToNotFindAnyElements(controller);
		});
	});
	describe("Update", () => {
		it("Should throw an error if provided data is invalid", async () => {
			const learner = await mockEntity(databaseService);
			await expect(
				controller.update(learner.id, {
					active: "blabla" as unknown as boolean,
					currentUser: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided learner doesn't exist", async () => {
			const user = await mockUser(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					currentUser: user,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if currentUser is disabled", async () => {
			const learner = await mockEntity(databaseService, null, {
				status: UserStatus.disabled,
			});
			await expect(
				controller.update(learner.id, {
					currentUser: learner.user,
				}),
			).rejects.toThrow();
		});
		it("Should update if provided data is correct", async () => {
			const learner = await mockEntity(databaseService);
			const result = await controller.update(learner.id, {
				currentUser: learner.user,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if learner is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the learner if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the learner if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(learnerRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the learner if provided id is correct and delete it and delete learner from its user", async () => {
			const learner = await mockEntity(databaseService);
			await expect(controller.delete(learner.id)).resolves.toBeTruthy();
			const user = await findOneById<User>(
				userRepository,
				learner.user.id,
			);
			expect(user.learners).toHaveLength(0);
		});
	});
});
