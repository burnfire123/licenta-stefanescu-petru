import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { User, UserStatus } from "../models/User";
import PasswordUtils from "../operations/User/PasswordUtils";
import {
  cleanCollections,
  findOneById,
  mockRole,
  mockUser,
} from "../utils/test/testUtils";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

describe(User.name, () => {
  let controller: UserController;
  let connection: Connection;
  const passwordUtils = new PasswordUtils();

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [UserService],
    }).compile();

    controller = module.get<UserController>(UserController);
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
  describe("Current user", () => {
    it("Should throw an error if provided token doesn't come from an user", async () => {
      await expect(
        controller.getCurrentUser(faker.string.alphanumeric(30)),
      ).rejects.toThrowError(NotFoundException);
    });
    it("Should not show user's passwords", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.getCurrentUser(`Bearer ${user.passwords[0].token}`),
      ).resolves.not.toHaveProperty("passwords");
    });
  });
  describe("Login", () => {
    it("Should throw an error if provided username doesn't exist", async () => {
      await expect(
        controller.login({
          username: faker.internet.userName(),
          password: faker.internet.password(),
        }),
      ).rejects.toThrowError(ConflictException);
    });
    it("Should throw an error if provided password doesn't exist for this user", async () => {
      const password = faker.internet.password();
      const username = faker.internet.userName();
      await mockUser(connection, {
        username,
        passwords: [
          {
            active: true,
            token: passwordUtils.generateToken(),
            value: passwordUtils.generatePasswordHash(password),
          },
        ],
      });
      await expect(
        controller.login({
          username,
          password: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided password is disabled", async () => {
      const username = faker.internet.userName();
      const password = faker.internet.password();
      await mockUser(connection, {
        username,
        passwords: [
          {
            active: false,
            token: passwordUtils.generateToken(),
            value: passwordUtils.generatePasswordHash(password),
          },
        ],
      });
      await expect(
        controller.login({
          username,
          password,
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if user is disabled", async () => {
      const username = faker.internet.userName();
      const password = faker.internet.password();
      await mockUser(connection, {
        username,
        status: UserStatus.disabled,
        passwords: [
          {
            active: true,
            token: passwordUtils.generateToken(),
            value: passwordUtils.generatePasswordHash(password),
          },
        ],
      });
      await expect(
        controller.login({
          username,
          password,
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should return user's token", async () => {
      const username = faker.internet.userName();
      const password = faker.internet.password();
      const user = await mockUser(connection, {
        username,
        passwords: [
          {
            active: true,
            token: passwordUtils.generateToken(),
            value: passwordUtils.generatePasswordHash(password),
          },
        ],
      });
      await expect(
        controller.login({
          username,
          password,
        }),
      ).resolves.toEqual({
        token: user.passwords.at(0).token,
      });
    });
  });
  describe("Register", () => {
    it("Should throw an error if provided username exists on a user", async () => {
      const username = faker.internet.userName();
      await mockUser(connection, {
        username,
      });
      const role = await mockRole(connection);
      await expect(
        controller.register({
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          password: faker.internet.password(),
          roleId: role.id,
          username,
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided role doesn't exist", async () => {
      const username = faker.internet.userName();
      await mockUser(connection, {
        username,
      });
      await expect(
        controller.register({
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          password: faker.internet.password(),
          roleId: faker.database.mongodbObjectId(),
          username,
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided role is disabled", async () => {
      const username = faker.internet.userName();
      const role = await mockRole(connection, {
        active: false,
      });
      await expect(
        controller.register({
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          password: faker.internet.password(),
          roleId: role.id,
          username,
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should register the user, with an active password that is hashed, and have an active user role assignment", async () => {
      const username = faker.internet.userName();
      const password = faker.internet.password();
      const role = await mockRole(connection);
      const result = await controller.register({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        password,
        roleId: role.id,
        username,
      });
      expect(result.passwords).toHaveLength(1);
      expect(result.passwords.at(0).active).toBe(true);
      expect(result.token).toBeTruthy();
      expect(result.passwords.at(0).value).not.toEqual(password);
      expect(result.roleAssignments).toHaveLength(1);
      expect(result.roleAssignments.at(0).active).toBe(true);
      expect(result.roleAssignments.at(0).role.id).toEqual(role.id);
    });
  });
  describe("Change password", () => {
    it("Should throw an error if provided username doesn't exist", async () => {
      await expect(
        controller.changePassword({
          username: faker.internet.userName(),
          oldPassword: faker.internet.password(),
          newPassword: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided old password doesn't exist", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.changePassword({
          username: user.username,
          oldPassword: faker.internet.password(),
          newPassword: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided old password isn't active for the user", async () => {
      const password = faker.internet.password();
      const user = await mockUser(connection, {
        passwords: [
          {
            active: false,
            value: password,
            token: passwordUtils.generateToken(),
          },
        ],
      });
      await expect(
        controller.changePassword({
          username: user.username,
          oldPassword: password,
          newPassword: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if user is disabled", async () => {
      const password = faker.internet.password();
      const user = await mockUser(connection, {
        status: UserStatus.disabled,
        passwords: [
          {
            active: true,
            value: password,
            token: passwordUtils.generateToken(),
          },
        ],
      });
      await expect(
        controller.changePassword({
          username: user.username,
          oldPassword: password,
          newPassword: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided passwords don't obey the password validation rules", async () => {
      const password = faker.internet.password({
        length: 5,
      });
      const user = await mockUser(connection, {
        passwords: [
          {
            active: true,
            value: password,
            token: passwordUtils.generateToken(),
          },
        ],
      });
      await expect(
        controller.changePassword({
          username: user.username,
          oldPassword: password,
          newPassword: faker.internet.password(),
        }),
      ).rejects.toThrow(ConflictException);
    });
    it("Should change the password, by disabling all other passwords, and adding a new active password", async () => {
      const password = "aaAA123!@";
      const user = await mockUser(connection, {
        passwords: [
          {
            active: true,
            value: passwordUtils.generatePasswordHash(password),
            token: passwordUtils.generateToken(),
          },
        ],
      });
      await expect(
        controller.changePassword({
          username: user.username,
          oldPassword: password,
          newPassword: password,
        }),
      ).resolves.toBeTruthy();
      const newUser = await findOneById<User>(
        connection.models[User.name],
        user.id,
      );
      expect(newUser.passwords).toHaveLength(2);
      expect(newUser.passwords.at(0).active).toBe(false);
      expect(newUser.passwords.at(1).active).toBe(true);
    });
  });
});
