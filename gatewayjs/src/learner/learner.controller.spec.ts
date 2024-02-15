import { faker } from "@faker-js/faker";
import {
  ConflictException,
  NotFoundException,
} from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import EventEmitter from "events";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Learner } from "../models/learner";
import { User, UserDocument } from "../models/user";
import { UserStatus } from "../models/user/UserStatus";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  findOneById,
  getAll,
  mockLearner,
  mockUser,
  expectControllerToNotFindById,
} from "../utils/test/testUtils";
import { LearnerController } from "./learner.controller";
import { EventEmittingLearnerService, LearnerService } from "./learner.service";

describe(Learner.name, () => {
  let controller: LearnerController;
  let connection: Connection;
  const mockEntity = mockLearner;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LearnerController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [
        LearnerService,
        {
          provide: "learnerEventEmitter",
          useValue: new EventEmitter(),
        },
        EventEmittingLearnerService,
      ],
    }).compile();

    controller = module.get<LearnerController>(LearnerController);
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
    it("Should throw an error if no current user is provided", async () => {
      await expect(
        controller.create(
          {
            currentUser: null,
          },
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided user doesn't exist", async () => {
      const currentUser = await mockUser(connection);
      currentUser.id = faker.database.mongodbObjectId();
      await expect(
        controller.create(
          {
            currentUser
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided data is invalid", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.create(
          {
            active: "bool" as unknown as boolean,
            currentUser: user,
          },
        ),
      ).rejects.toThrow();
    });
    it("Shouldn't create the learner if provided currentUser isn't active", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.disabled,
      });
      await expect(
        controller.create(
          {
            currentUser: user,
          },
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the learner if provided data is correct", async () => {
      const user = await mockUser(connection);
      const result = await controller.create(
        {
          currentUser: user,
        },
      );
      expect(result).toMatchObject({
        active: true,
      });
      expect(result.configs).toHaveLength(0);
      expect(result.user.id).toEqual(user.id);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if no id is provided", async () => {
      await expectControllerToNotFindById(controller, "");
    });
    it("Should throw an error if learner is not found", async () => {
      await expectControllerToNotFindRandomId(controller);
    });
    it("Shouldn't find the learner if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the learner if provided id is correct", async () => {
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
      expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      await expectControllerToNotFindAnyElements(controller);
    });
  });
  describe("Update", () => {
    it("Should throw an error if provided data is invalid", async () => {
      const learner = await mockEntity(connection);
      await expect(
        controller.update(
          learner.id,
          {
            active: "blabla" as unknown as boolean,
            currentUser: null,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided learner doesn't exist", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            currentUser: user,
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if currentUser is disabled", async () => {
      const learner = await mockEntity(connection, null, {
        status: UserStatus.disabled,
      });
      const learnerObject = _.omit(learner.toObject(), ["_id", "__v", "createdAt", "updatedAt"]);
      await expect(controller.update(learner.id, {
        ...learnerObject,
        currentUser: learner.user
      })).rejects.toThrow();
    });
    it("Should update if provided data is correct", async () => {
      const learner = await mockEntity(connection);
      const learnerObject = _.omit(learner.toObject(), ["_id", "__v", "createdAt", "updatedAt", "user"]);
      const result = await controller.update(
        learner.id,
        {
          ...learnerObject,
          currentUser: learner.user,
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if learner is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the learner if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the learner if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[Learner.name])).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the learner if provided id is correct and delete it and delete learner from its user", async () => {
      const learner = await mockEntity(connection);
      await expect(controller.delete(learner.id)).resolves.toBeTruthy();
      const user = await findOneById<UserDocument>(
        connection.models[User.name],
        learner.user.id,
      );
      expect(user.learners).toHaveLength(0);
    });
  });
  // describe("Authorize learner", () => {
  //   it("Should throw an error if learner isn't found", async () => {
  //     const user = await mockUser(connection);
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: faker.database.mongodbObjectId(),
  //         token: user.passwords.at(-1).token,
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should throw an error if learner isn't active", async () => {
  //     const user = await mockUser(connection);
  //     const learner = await mockLearner(connection, {
  //       active: false,
  //     });
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token: user.passwords.at(-1).token,
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should throw an error if a user token isn't found", async () => {
  //     const learner = await mockLearner(connection);
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token: faker.string.sample(),
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should throw an error if a user has that token, but the associated password isn't active", async () => {
  //     const passwordUtils = new PasswordUtils();
  //     const token = passwordUtils.generateToken();
  //     const user = await mockUser(connection, {
  //       passwords: [
  //         {
  //           active: false,
  //           value: passwordUtils.generatePasswordHash("password"),
  //           token,
  //         },
  //       ],
  //     });
  //     const learner = await mockLearner(connection, {
  //       user,
  //     });
  //     expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token,
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should throw an error if user doesn't have learner.* permission", async () => {
  //     const passwordUtils = new PasswordUtils();
  //     const token = passwordUtils.generateToken();
  //     const user = await mockUser(connection, {
  //       passwords: [
  //         {
  //           active: true,
  //           value: passwordUtils.generatePasswordHash("password"),
  //           token,
  //         },
  //       ],
  //     });
  //     const learner = await mockLearner(connection, {
  //       user,
  //     });
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token,
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should throw an error if learner isn't offline", async () => {
  //     const passwordUtils = new PasswordUtils();
  //     const token = passwordUtils.generateToken();
  //     const permission = await mockPermission(connection, {
  //       name: "learner.*",
  //     });
  //     const role = await mockRole(connection);
  //     await mockRolePermission(connection, {
  //       role,
  //       permission,
  //     });
  //     const user = await mockUser(connection, {
  //       passwords: [
  //         {
  //           active: true,
  //           value: passwordUtils.generatePasswordHash("password"),
  //           token,
  //         },
  //       ],
  //     });
  //     await mockUserRole(connection, {
  //       user,
  //       role,
  //     });
  //     const learner = await mockLearner(connection, {
  //       user,
  //       status: "idle",
  //     });
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token,
  //       }),
  //     ).rejects.toThrow(UnauthorizedException);
  //   });
  //   it("Should return nothing otherwise", async () => {
  //     const passwordUtils = new PasswordUtils();
  //     const token = passwordUtils.generateToken();
  //     const permission = await mockPermission(connection, {
  //       name: "learner.*",
  //     });
  //     const role = await mockRole(connection);
  //     await mockRolePermission(connection, {
  //       role,
  //       permission,
  //     });
  //     const user = await mockUser(connection, {
  //       passwords: [
  //         {
  //           active: true,
  //           value: passwordUtils.generatePasswordHash("password"),
  //           token,
  //         },
  //       ],
  //     });
  //     await mockUserRole(connection, {
  //       user,
  //       role,
  //     });
  //     const learner = await mockLearner(connection, {
  //       user,
  //     });
  //     await expect(
  //       controller.authorizeLearner({
  //         learnerId: learner.id,
  //         token,
  //       }),
  //     ).resolves.toBeUndefined();
  //   });
  // });
});
