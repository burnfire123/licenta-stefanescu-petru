import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Permission, PermissionDocument } from "../models/authorization/permission";
import { Role, RoleDocument } from "../models/authorization/role";
import { RolePermission } from "../models/authorization/rolepermission";
import { commonModuleImports } from "../models/constants";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  findOneById,
  getAll,
  mockPermission,
  mockRole,
  mockRolePermission,
  expectControllerToNotFindById,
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
          {
            active: "" as unknown as boolean,
            roleId: role.id,
            permissionId: permission.id,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided role doesn't exist", async () => {
      const permission = await mockPermission(connection);
      await expect(
        controller.create(
          {
            roleId: faker.database.mongodbObjectId(),
            permissionId: permission.id,
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided permission doesn't exist", async () => {
      const role = await mockRole(connection);
      await expect(
        controller.create(
          {
            roleId: role.id,
            permissionId: faker.database.mongodbObjectId(),
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should create the role permission if provided data is correct", async () => {
      const role = await mockRole(connection);
      const permission = await mockPermission(connection);
      await expect(
        controller.create(
          {
            roleId: role.id,
            permissionId: permission.id,
          },
        ),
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
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the role permission if provided id is correct", async () => {
      const { id } = await mockEntity(connection);
      await expect(controller.findById(id)).resolves.toBeTruthy();
    });
  });
  describe("Get all", () => {
    it("Should not find any elements at first", async () => {
      await expectControllerToNotFindAnyElements(controller);
    });
    it("Should find one element if it is inserted", async () => {
      await mockEntity(connection);
      const results = await controller.getAll();
      expect(results).toHaveLength(1);
    });
    it("Should not find an element if it is deleted", async () => {
      await expectControllerToNotFindAnyElements(controller);
    });
  });
  describe("Update", () => {
    it("Should throw an error if provided data is invalid", async () => {
      const rolePermission = await mockEntity(connection);
      await expect(
        controller.update(
          rolePermission.id,
          {
            active: "dada" as unknown as boolean,
            roleId: rolePermission.role.id,
            permissionId: rolePermission.permission.id,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided role permission doesn't exist", async () => {
      const role = await mockRole(connection);
      const permission = await mockPermission(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            roleId: role.id,
            permissionId: permission.id,
          },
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
          {
            roleId: faker.database.mongodbObjectId(),
            permissionId: permission.id,
          },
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
          {
            roleId: role.id,
            permissionId: faker.database.mongodbObjectId(),
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const rolePermission = await mockEntity(connection);
      const rolePermissionObject = _.omit(rolePermission.toObject(), ["_id", "__v", "createdAt", "updatedAt", "permission", "role"]);
      const newRole = await mockRole(connection);
      const newPermission = await mockPermission(connection);
      const result = await controller.update(
        rolePermission.id,
        {
          ...rolePermissionObject,
          active: false,
          roleId: newRole.id,
          permissionId: newPermission.id,
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if role permission is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the role permission if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the role permission if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[RolePermission.name])).toHaveLength(
        0,
      );
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the role permission if provided id is correct, delete it, and delete references from roles and permissions", async () => {
      const rolePermission = await mockRolePermission(connection);
      await expect(controller.delete(rolePermission.id)).resolves.toBeTruthy();
      const role = await findOneById<RoleDocument>(
        connection.models[Role.name],
        rolePermission.role.id,
      );
      expect(role.permissionAssignments).toHaveLength(0);
      const permission = await findOneById<PermissionDocument>(
        connection.models[Permission.name],
        rolePermission.permission.id,
      );
      expect(permission.roleAssignments).toHaveLength(0);
    });
  });
});
