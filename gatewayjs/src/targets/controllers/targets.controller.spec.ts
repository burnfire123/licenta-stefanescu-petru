import { Test, TestingModule } from "@nestjs/testing";
import { TargetsController } from "./targets.controller";
import { TargetsModule } from "../targets.module";
import { DatabaseService } from "../../database/database.service";
import { faker } from "@faker-js/faker";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, getAll, mockTarget } from "../../utils/test/testUtils";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";
import { TargetRepository } from "../repositories/target.repository";

describe("TargetsController", () => {
	let controller: TargetsController;
	let databaseService: DatabaseService;
	let targetRepository: ITargetRepository;
	let app: INestApplication;
	const mockEntity = mockTarget;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetsModule],
		}).compile();

		controller = module.get<TargetsController>(TargetsController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		targetRepository = module.get<ITargetRepository>(TargetRepository);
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
		it("Should throw an error if provided data is invalid", async () => {
			await expect(
				controller.create({
					name: null,
					type: null,
				}),
			).rejects.toThrow();
		});
		it("Should create the target if provided data is correct", async () => {
			const name = faker.person.fullName();
			const birthYear = faker.date.anytime().getFullYear();
			await expect(
				controller.create({
					name,
					type: "politician",
					data: {
						birthYear,
					},
				}),
			).resolves.toMatchObject({
				name,
				type: "politician",
				data: {
					birthYear,
				},
			});
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if target is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the target if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the target if provided id is correct", async () => {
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
		});
		it("Should not find an element if it is deleted", async () => {
			await expectControllerToNotFindAnyElements(controller);
		});
	});
	describe("Update", () => {
		it("Should throw an error if provided data is invalid", async () => {
			const target = await mockEntity(databaseService);
			await expect(
				controller.update(target.id, {
					name: null,
					type: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided target doesn't exist", async () => {
			await expect(
				controller.update(faker.string.uuid(), {
					name: faker.person.fullName(),
					type: "politician",
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const target = await mockEntity(databaseService);
			const result = await controller.update(target.id, {
				name: faker.company.name(),
				type: "company",
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if target is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the target if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the target if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(targetRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
	});
});
