import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { User } from "../models/User";
import { cleanCollections, mockUser } from "../utils/test/testUtils";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";

describe(User.name, () => {
  let controller: UserController;
  let connection: Connection;
  const mockEntity = mockUser;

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
  describe("Login", () => {
    it.todo("Should throw an error if provided username doesn't exist");
    it.todo(
      "Should throw an error if provided password doesn't exist for this user",
    );
    it.todo("Should throw an error if provided password is disabled");
    it.todo("Should throw an error if user is disabled");
    it.todo("Should return user's token");
  });
  describe("Register", () => {
    it.todo("Should throw an error if provided username exists on a user");
    it.todo("Should throw an error if provided role doesn't exist");
    it.todo("Should throw an error if provided role is disabled");
    it.todo(
      "Should register the user, with an active password that is hashed, and have an active user role assignment",
    );
  });
  describe("Change password", () => {
    it.todo("Should throw an error if provided username doesn't exist");
    it.todo("Should throw an error if provided old password doesn't exist");
    it.todo(
      "Should throw an error if provided old password isn't active for the user",
    );
    it.todo("Should throw an error if user is disabled");
    it.todo(
      "Should throw an error if provided passwords don't obey the password validation rules",
    );
    it.todo(
      "Should change the password, by disabling all other passwords, and adding a new active password",
    );
  });
});
