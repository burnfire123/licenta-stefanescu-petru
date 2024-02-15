import { faker } from "@faker-js/faker";
import { NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Permission } from "../models/authorization/permission";
import { RolePermission, RolePermissionDocument } from "../models/authorization/rolepermission";
import { commonModuleImports } from "../models/constants";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  getAll,
  mockPermission,
  mockRolePermission,
  expectControllerToNotFindById,
} from "../utils/test/testUtils";
import { PermissionController } from "./permission.controller";
import { PermissionService } from "./permission.service";

describe(Permission.name, () => {
  let controller: PermissionController;
  let connection: Connection;
  const mockEntity = mockPermission;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PermissionController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [PermissionService],
    }).compile();

    controller = module.get<PermissionController>(PermissionController);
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
      await expect(
        controller.create(
          {
            name: null,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should create the permission if provided data is correct", async () => {
      await expect(
        controller.create(
          {
            name: "resource.create",
          },
        ),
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
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the permission if provided id is correct", async () => {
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
      const permission = await mockEntity(connection);
      await expect(
        controller.update(
          permission.id,
          {
            name: null,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided permission doesn't exist", async () => {
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            name: "resource.create",
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const permission = await mockEntity(connection);
      const permissionObject = _.omit(permission.toObject(), [
        "_id", "createdAt", "updatedAt", "roleAssignments", "__v"
      ]);
      const result = await controller.update(
        permission.id,
        {
          ...permissionObject,
          name: "resource.update",
          active: false,
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if permission is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the permission if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the permission if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[Permission.name])).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the permission if provided id is correct, delete it and all role permission assignments", async () => {
      const rolePermission = await mockRolePermission(connection);
      await expect(
        controller.delete(rolePermission.permission.id),
      ).resolves.toBeTruthy();
      await expect(
        getAll<RolePermissionDocument>(connection.models[RolePermission.name]),
      ).resolves.toHaveLength(0);
    });
  });
});
