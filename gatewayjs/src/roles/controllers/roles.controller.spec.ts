import { faker } from "@faker-js/faker";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { RolePermission } from "../../role-permissions/entities/role-permission.entity";
import { IRolePermissionRepository } from "../../role-permissions/repositories/interfaces/role-permission.repository.interface";
import { RolePermissionRepository } from "../../role-permissions/repositories/role-permission.repository";
import { UserRole } from "../../user-roles/entities/user-role.entity";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import { UserRoleRepository } from "../../user-roles/repositories/user-role.repository";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, getAll, mockRole, mockRolePermission, mockUserRole } from "../../utils/test/testUtils";
import { IRoleRepository } from "../repositories/interfaces/role.repository.interface";
import { RoleRepository } from "../repositories/role.repository";
import { RolesModule } from "../roles.module";
import { IRoleController } from "./role.controller.interface";
import { RoleController } from "./roles.controller";

describe("RolesController", () => {
	let controller: IRoleController;
	let databaseService: DatabaseService;
	let roleRepository: IRoleRepository;
	let userRoleRepository: IUserRoleRepository;
	let app: INestApplication;
	let rolePermissionRepository: IRolePermissionRepository;
	const mockEntity = mockRole;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolesModule],
		}).compile();

		controller = module.get<IRoleController>(RoleController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		roleRepository = module.get<IRoleRepository>(RoleRepository);
		rolePermissionRepository = new RolePermissionRepository(databaseService);
		userRoleRepository = new UserRoleRepository(databaseService);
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
		it("Should create the role if provided data is correct", async () => {
			await expect(
				controller.create({
					name: "Admin",
				}),
			).resolves.toMatchObject({
				name: "Admin",
				active: true,
			});
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if role is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the role if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the role if provided id is correct", async () => {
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
			const role = await mockEntity(databaseService);
			await expect(
				controller.update(role.id, {
					name: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided role doesn't exist", async () => {
			await expect(
				controller.update(faker.string.uuid(), {
					name: faker.lorem.word(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const role = await mockEntity(databaseService);
			const result = await controller.update(role.id, {
				name: "Admin",
				active: false,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if role is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the role if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the role if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(roleRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the role if provided id is correct, delete it, all role permission assignments, and all user role assignments", async () => {
			const rolePermission = await mockRolePermission(databaseService);
			await mockUserRole(databaseService, {
				roleId: rolePermission.role.id,
			});
			await expect(
				controller.delete(rolePermission.role.id),
			).resolves.toBeTruthy();
			await expect(
				getAll<RolePermission>(rolePermissionRepository),
			).resolves.toHaveLength(0);
			await expect(
				getAll<UserRole>(userRoleRepository),
			).resolves.toHaveLength(0);
		});
	});
});
