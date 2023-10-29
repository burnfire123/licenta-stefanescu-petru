import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Permission, Role, RolePermission } from "../models/Authorization";
import { commonModuleImports } from "../models/constants";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockPermission,
  mockRole,
  mockRolePermission,
} from "../utils/test/testUtils";
import { RolePermissionController } from "./role-permission.controller";
import { RolePermissionService } from "./role-permission.service";

describe(RolePermission.name, () => {
  let controller: RolePermissionController;
  let connection: Connection;
  const mockEntity = mockRolePermission;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolePermissionController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [RolePermissionService],
    }).compile();

    controller = module.get<RolePermissionController>(RolePermissionController);
    connection = module.get<Connection>(getConnectionToken());
  });
  afterAll(async () => {
    await connection.close();
  });
  beforeEach(async () => {
    await cleanCollections(Object.values(connection.models));
  });
  afterEach(async () => {
    await cleanCollections(Object.values(connection.models));
  });
  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("Create", () => {
    it("Should throw an error if provided data is invalid", async () => {
      const role = await mockRole(connection);
      const permission = await mockPermission(connection);
      await expect(
        controller.create(
          Object.assign({
            active: "",
            roleId: role.id,
            permissionId: permission.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided role doesn't exist", async () => {
      const permission = await mockPermission(connection);
      await expect(
        controller.create(
          Object.assign({
            roleId: faker.database.mongodbObjectId(),
            permissionId: permission.id,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided permission doesn't exist", async () => {
      const role = await mockRole(connection);
      await expect(
        controller.create(
          Object.assign({
            roleId: role.id,
            permissionId: faker.database.mongodbObjectId(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should create the role permission if provided data is correct", async () => {
      const role = await mockRole(connection);
      const permission = await mockPermission(connection);
      await expect(
        controller.create(
          Object.assign({
            roleId: role.id,
            permissionId: permission.id,
          }),
        ),
      ).resolves.toMatchObject({
        active: true,
      });
    });
  });
  describe("Find one", () => {
    it("Should throw an error if role is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the role permission if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the role permission if provided id is correct", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.findById(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Get all", () => {
    it("Should not find any elements at first", async () => {
      const results = await controller.getAll();
      expect(results).toHaveLength(0);
    });
    it("Should find one element if it is inserted", async () => {
      await mockEntity(connection);
      const results = await controller.getAll();
      expect(results).toHaveLength(1);
      expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      const results = await controller.getAll();
      expect(results).toHaveLength(0);
    });
  });
  describe("Update", () => {
    it("Should throw an error if provided data is invalid", async () => {
      const rolePermission = await mockEntity(connection);
      await expect(
        controller.update(
          rolePermission.id,
          Object.assign({
            active: null,
            roleId: rolePermission.role.id,
            permissionId: rolePermission.permission.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided role permission doesn't exist", async () => {
      const role = await mockRole(connection);
      const permission = await mockPermission(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            roleId: role.id,
            permissionId: permission.id,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided role doesn't exist", async () => {
      const permission = await mockPermission(connection);
      const rolePermission = await mockRolePermission(connection, {
        permission,
      });
      await expect(
        controller.update(
          rolePermission.id,
          Object.assign({
            roleId: faker.database.mongodbObjectId(),
            permissionId: permission.id,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided permission doesn't exist", async () => {
      const role = await mockRole(connection);
      const rolePermission = await mockRolePermission(connection, {
        role,
      });
      await expect(
        controller.update(
          rolePermission.id,
          Object.assign({
            roleId: role.id,
            permissionId: faker.database.mongodbObjectId(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const rolePermission = await mockEntity(connection);
      const newRole = await mockRole(connection);
      const newPermission = await mockPermission(connection);
      try {
        const result = await controller.update(
          rolePermission.id,
          Object.assign({
            ...rolePermission,
            active: false,
            roleId: newRole.id,
            permissionId: newPermission.id,
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Delete", () => {
    it("Should throw an error if role permission is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the role permission if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the role permission if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(
          await getAll(connection.models[RolePermission.name]),
        ).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the role permission if provided id is correct, delete it, and delete references from roles and permissions", async () => {
      const rolePermission = await mockRolePermission(connection);
      await expect(controller.delete(rolePermission.id)).resolves.toBeTruthy();
      const role = await findOneById<Role>(
        connection.models[Role.name],
        rolePermission.role.id,
      );
      expect(role.permissionAssignments).toHaveLength(0);
      const permission = await findOneById<Permission>(
        connection.models[Permission.name],
        rolePermission.permission.id,
      );
      expect(permission.roleAssignments).toHaveLength(0);
    });
  });
});
