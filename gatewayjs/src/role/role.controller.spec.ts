import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Role } from "../models/authorization/role";
import { RolePermission, RolePermissionDocument } from "../models/authorization/rolepermission";
import { commonModuleImports } from "../models/constants";
import { UserRole, UserRoleDocument } from "../models/userrole";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  getAll,
  mockRole,
  mockRolePermission,
  mockUserRole,
  expectControllerToNotFindById,
} from "../utils/test/testUtils";
import { RoleController } from "./role.controller";
import { RoleService } from "./role.service";

describe(Role.name, () => {
  let controller: RoleController;
  let connection: Connection;
  const mockEntity = mockRole;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RoleController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [RoleService],
    }).compile();

    controller = module.get<RoleController>(RoleController);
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
    it("Should create the role if provided data is correct", async () => {
      await expect(
        controller.create(
          {
            name: "Admin",
          },
        ),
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
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the role if provided id is correct", async () => {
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
      const role = await mockEntity(connection);
      await expect(
        controller.update(
          role.id,
          {
            name: null,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided role doesn't exist", async () => {
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            name: faker.lorem.word(),
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const role = await mockEntity(connection);
      const roleObject = _.omit(role.toObject(), [
        "_id", "createdAt", "updatedAt", "permissionAssignments", "__v", "users"
      ]);
      const result = await controller.update(
        role.id,
        {
          ...roleObject,
          name: "Admin",
          active: false,
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if role is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the role if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the role if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[Role.name])).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the role if provided id is correct, delete it, all role permission assignments, and all user role assignments", async () => {
      const rolePermission = await mockRolePermission(connection);
      await mockUserRole(connection, {
        role: rolePermission.role,
      });
      await expect(
        controller.delete(rolePermission.role.id),
      ).resolves.toBeTruthy();
      await expect(
        getAll<RolePermissionDocument>(connection.models[RolePermission.name]),
      ).resolves.toHaveLength(0);
      await expect(
        getAll<UserRoleDocument>(connection.models[UserRole.name]),
      ).resolves.toHaveLength(0);
    });
  });
});
