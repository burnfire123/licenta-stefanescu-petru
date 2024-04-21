import { faker } from "@faker-js/faker";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { DatabaseService } from "../../database/database.service";
import { RolePermission } from "../../role-permissions/entities/role-permission.entity";
import { IRolePermissionRepository } from "../../role-permissions/repositories/interfaces/role-permission.repository.interface";
import { RolePermissionRepository } from "../../role-permissions/repositories/role-permission.repository";
import {
	expectControllerToNotFindAnyElements,
	expectControllerToNotFindRandomId,
	expectControllerToNotDeleteById,
	expectControllerToNotDeleteByRandomId,
	getAll,
	mockPermission,
	mockRolePermission,
	expectControllerToNotFindById,
} from "../../utils/test/testUtils";
import { PermissionsModule } from "../permissions.module";
import { IPermissionRepository } from "../repositories/interfaces/permission.repository.interface";
import { PermissionRepository } from "../repositories/permission.repository";
import { IPermissionController } from "./permission.controller.interface";
import { PermissionsController } from "./permissions.controller";

describe(PermissionsController.name, () => {
	let controller: IPermissionController;
	let databaseService: DatabaseService;
	let rolePermissionRepository: IRolePermissionRepository;
	let app: INestApplication;
	let permissionRepository: IPermissionRepository;
	const mockEntity = mockPermission;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [PermissionsModule],
		}).compile();

		controller = module.get<IPermissionController>(PermissionsController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		rolePermissionRepository = new RolePermissionRepository(databaseService);
		permissionRepository = module.get<IPermissionRepository>(PermissionRepository);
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
				}),
			).rejects.toThrow();
		});
		it("Should create the permission if provided data is correct", async () => {
			await expect(
				controller.create({
					name: "resource.create",
				}),
			).resolves.toMatchObject({
				name: "resource.create",
				active: true,
			});
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if permission is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the permission if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the permission if provided id is correct", async () => {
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
			const permission = await mockEntity(databaseService);
			await expect(
				controller.update(permission.id, {
					name: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided permission doesn't exist", async () => {
			await expect(
				controller.update(faker.string.uuid(), {
					name: "resource.create",
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const permission = await mockEntity(databaseService);
			const result = await controller.update(permission.id, {
				name: "resource.update",
				active: false,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if permission is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the permission if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the permission if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(permissionRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the permission if provided id is correct, delete it and all role permission assignments", async () => {
			const rolePermission = await mockRolePermission(databaseService);
			await expect(
				controller.delete(rolePermission.permission.id),
			).resolves.toBeTruthy();
			await expect(
				getAll<RolePermission>(rolePermissionRepository),
			).resolves.toHaveLength(0);
		});
	});
});
