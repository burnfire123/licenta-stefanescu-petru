import { faker } from "@faker-js/faker";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { Permission } from "../../permissions/entities/permission.entity";
import { IPermissionRepository } from "../../permissions/repositories/interfaces/permission.repository.interface";
import { PermissionRepository } from "../../permissions/repositories/permission.repository";
import { Role } from "../../roles/entities/role.entity";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { RoleRepository } from "../../roles/repositories/role.repository";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockPermission, mockRole, mockRolePermission } from "../../utils/test/testUtils";
import { IRolePermissionRepository } from "../repositories/interfaces/role-permission.repository.interface";
import { RolePermissionRepository } from "../repositories/role-permission.repository";
import { RolePermissionsModule } from "../role-permissions.module";
import { RolePermissionController } from "./role-permissions.controller";

describe("RolePermissionsController", () => {
	let controller: RolePermissionController;
	let databaseService: DatabaseService;
	let rolePermissionRepository: IRolePermissionRepository;
	let roleRepository: IRoleRepository;
	let app: INestApplication;
	let permissionRepository: IPermissionRepository;
	const mockEntity = mockRolePermission;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolePermissionsModule],
		}).compile();

		controller = module.get<RolePermissionController>(
			RolePermissionController,
		);
		databaseService = module.get<DatabaseService>(DatabaseService);
		rolePermissionRepository = module.get<IRolePermissionRepository>(RolePermissionRepository);
		roleRepository = module.get<IRoleRepository>(RoleRepository);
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
			const role = await mockRole(databaseService);
			const permission = await mockPermission(databaseService);
			await expect(
				controller.create({
					active: "" as unknown as boolean,
					roleId: role.id,
					permissionId: permission.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided role doesn't exist", async () => {
			const permission = await mockPermission(databaseService);
			await expect(
				controller.create({
					roleId: faker.string.uuid(),
					permissionId: permission.id,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided permission doesn't exist", async () => {
			const role = await mockRole(databaseService);
			await expect(
				controller.create({
					roleId: role.id,
					permissionId: faker.string.uuid(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should create the role permission if provided data is correct", async () => {
			const role = await mockRole(databaseService);
			const permission = await mockPermission(databaseService);
			await expect(
				controller.create({
					roleId: role.id,
					permissionId: permission.id,
				}),
			).resolves.toMatchObject({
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
		it("Shouldn't find the role permission if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the role permission if provided id is correct", async () => {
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
			const rolePermission = await mockEntity(databaseService);
			await expect(
				controller.update(rolePermission.id, {
					active: "dada" as unknown as boolean,
					roleId: rolePermission.role.id,
					permissionId: rolePermission.permission.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided role permission doesn't exist", async () => {
			const role = await mockRole(databaseService);
			const permission = await mockPermission(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					roleId: role.id,
					permissionId: permission.id,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided role doesn't exist", async () => {
			const permission = await mockPermission(databaseService);
			const rolePermission = await mockRolePermission(databaseService, {
				permissionId: permission.id,
			});
			await expect(
				controller.update(rolePermission.id, {
					roleId: faker.string.uuid(),
					permissionId: permission.id,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided permission doesn't exist", async () => {
			const role = await mockRole(databaseService);
			const rolePermission = await mockRolePermission(databaseService, {
				roleId: role.id,
			});
			await expect(
				controller.update(rolePermission.id, {
					roleId: role.id,
					permissionId: faker.string.uuid(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const rolePermission = await mockEntity(databaseService);
			const newRole = await mockRole(databaseService);
			const newPermission = await mockPermission(databaseService);
			const result = await controller.update(rolePermission.id, {
				active: false,
				roleId: newRole.id,
				permissionId: newPermission.id,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if role permission is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the role permission if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the role permission if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(rolePermissionRepository)).toHaveLength(
				0,
			);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the role permission if provided id is correct, delete it, and delete references from roles and permissions", async () => {
			const rolePermission = await mockRolePermission(databaseService);
			await expect(controller.delete(rolePermission.id)).resolves.toBeTruthy();
			const role = await findOneById<Role>(
				roleRepository,
				rolePermission.role.id,
			);
			expect(role.permissionAssignments).toHaveLength(0);
			const permission = await findOneById<Permission>(
				permissionRepository,
				rolePermission.permission.id,
			);
			expect(permission.RolePermission).toHaveLength(0);
		});
	});
});
