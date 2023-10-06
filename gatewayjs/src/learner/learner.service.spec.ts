import { ConflictException, NotFoundException } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection, Model } from "mongoose";
import { testEnvFilePath } from "../models/constants";
import { Learner } from "../models/Learner";
import { User, UserRole, UserStatus } from "../models/User";
import PasswordUtils from "../operations/User/PasswordUtils";
import {
  cleanCollection,
  cleanCollections,
  failTest,
  findRole,
  getAll,
  initTestEnv,
  mockLearner,
  mockUser,
  mockUserRole,
  randomValidMongoId,
} from "../utils/test/testUtils";
import { ILearnerService } from "./learner.interface";
import { LearnerService } from "./learner.service";

describe("LearnerService", () => {
  type serviceInterface = ILearnerService;
  type EntityType = Learner;
  const Entity = Learner;
  const mockEntity = mockLearner;
  const serviceImplementation = LearnerService;
  let models;
  let service: serviceInterface;
  let connection: Connection;

  beforeAll(async () => {
    const dbData = await initTestEnv();
    connection = dbData.connection;
    models = dbData.models;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: "serviceImplementation",
          useFactory: (
            learnerModel: Model<Learner>,
            userModel: Model<User>,
            userRoleModel: Model<UserRole>,
          ) => {
            return new serviceImplementation(
              learnerModel,
              userModel,
              userRoleModel,
            );
          },
          inject: ["learnerModel", "userModel", "userRoleModel"],
        },
        {
          provide: "learnerModel",
          useValue: models.Learner,
        },
        {
          provide: "userModel",
          useValue: models.User,
        },
        {
          provide: "userRoleModel",
          useValue: models.UserRole,
        },
      ],
      imports: [
        ConfigModule.forRoot({
          envFilePath: testEnvFilePath,
        }),
      ],
    }).compile();

    service = module.get<serviceInterface>("serviceImplementation");
  });

  afterAll(async () => {
    await connection.close();
  });

  beforeEach(async () => {
    await cleanCollections(Object.values(models));
  });

  afterEach(async () => {
    await cleanCollections(Object.values(models));
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("Create", () => {
    it("Should throw an error if provided user doesn't exist", async () => {
      try {
        await service.create(
          new Entity({
            active: true,
            configs: [],
            userId: randomValidMongoId,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const user = await mockUser(models.User);
      try {
        await service.create(
          new Entity({
            active: null,
            configs: null,
            userId: user.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should create the learner if all data is valid", async () => {
      const user = await mockUser(models.User);
      const result = await service.create(
        new Entity({
          active: true,
          configs: [],
          userId: user.id,
        }),
      );
      expect(result).toBeTruthy();
      expect(typeof result.id).toBe("string");
      expect(result.userId).toEqual(user.id);
      const all = await getAll<EntityType>(models.Learner);
      expect(all).toHaveLength(1);
    });
  });

  describe("Delete", () => {
    it("Should throw an error if learner is not found", async () => {
      try {
        await service.delete(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the learner if provided id is wrong", async () => {
      await mockEntity(models.Learner);
      try {
        await service.delete(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the learner if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(models.Learner);
      try {
        const result = await service.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll<EntityType>(models.Learner)).toHaveLength(0);
        await service.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
  });

  describe("Find one", () => {
    it("Should throw an error if learner is not found", async () => {
      try {
        await service.findById(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the learner if provided id is wrong", async () => {
      await mockEntity(models.Learner);
      try {
        await service.findById(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the learner if provided id is correct", async () => {
      const { id } = await mockEntity(models.Learner);
      try {
        const result = await service.findById(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
      } catch (err) {
        failTest(false, err);
      }
    });
  });

  describe("Get all", () => {
    it("Should not find any elements at first", async () => {
      const results = await service.getAll();
      expect(results).toHaveLength(0);
    });
    it("Should find one element if it is inserted", async () => {
      await mockEntity(models.Learner);
      const results = await service.getAll();
      expect(results).toHaveLength(1);
      expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      await cleanCollection(models.Learner);
      const results = await service.getAll();
      expect(results).toHaveLength(0);
    });
  });

  describe("Update", () => {
    it("Should throw an error if provided user doesn't exist", async () => {
      const learner = await mockEntity(models.Learner);
      try {
        await service.update(
          learner.id,
          new Entity({
            active: true,
            configs: [],
            userId: randomValidMongoId,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const user = await mockUser(models.User);
      const learner = await mockEntity(models.Learner);
      try {
        await service.update(
          learner.id,
          new Entity({
            active: null,
            configs: null,
            userId: user.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided learner doesn't exist", async () => {
      const user = await mockUser(models.User);
      try {
        await service.update(
          randomValidMongoId,
          new Entity({
            active: false,
            configs: [],
            userId: user.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should update if provided data is correct", async () => {
      const user = await mockUser(models.User);
      const learner = await mockEntity(models.Learner);
      try {
        const result = await service.update(
          learner.id,
          new Entity({
            active: true,
            configs: [],
            userId: user.id,
          }),
        );
        expect(result).toBeTruthy();
        expect(result.userId).toEqual(user.id);
      } catch (err) {
        failTest(false, err);
      }
    });
  });

  describe("Authorize learner", () => {
    const passwordUtils: PasswordUtils = new PasswordUtils();
    it("Should throw an error if provided data is invalid", async () => {
      try {
        await service.authorizeLearner({
          learnerId: null,
          token: null,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided Learner doesn't exist", async () => {
      try {
        await service.authorizeLearner({
          learnerId: randomValidMongoId,
          token: "",
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided Learner is disabled", async () => {
      const learner = await mockEntity(models.Learner, {
        active: false,
      });
      try {
        await service.authorizeLearner({
          learnerId: learner.id,
          token: "",
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided User token doesn't exist", async () => {
      const user = await mockUser(models.User, {
        status: UserStatus.active,
        passwords: [
          {
            active: true,
            value: passwordUtils.generatePasswordHash("password"),
            token: passwordUtils.generateToken(),
          },
        ],
      });
      const learner = await mockLearner(models.Learner, {
        userId: user.id,
      });
      try {
        await service.authorizeLearner({
          learnerId: learner.id,
          token: "blabla",
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided User token exists, but it's disabled", async () => {
      const token = passwordUtils.generateToken();
      const user = await mockUser(models.User, {
        status: UserStatus.active,
        passwords: [
          {
            active: false,
            value: passwordUtils.generatePasswordHash("password"),
            token,
          },
        ],
      });
      const learner = await mockEntity(models.Learner, {
        userId: user.id,
      });
      try {
        await service.authorizeLearner({
          learnerId: learner.id,
          token,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided User token exists, it is active, but User isn't active", async () => {
      const token = passwordUtils.generateToken();
      const user = await mockUser(models.User, {
        status: UserStatus.disabled,
        passwords: [
          {
            active: true,
            value: passwordUtils.generatePasswordHash("password"),
            token,
          },
        ],
      });
      const learner = await mockLearner(models.Learner, {
        userId: user.id,
      });
      try {
        await service.authorizeLearner({
          learnerId: learner.id,
          token,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it(`Should throw an error if provided User exists, but he doesn't have "learner.*" permission`, async () => {
      const token = passwordUtils.generateToken();
      const user = await mockUser(models.User, {
        status: UserStatus.active,
        passwords: [
          {
            active: true,
            value: passwordUtils.generatePasswordHash("password"),
            token,
          },
        ],
      });
      // We assume the "normal" role doesn't have this permission
      const role = await findRole(models.Role, {
        name: "normal",
        active: true,
      });
      await mockUserRole(models.UserRole, {
        userId: user.id,
        roleId: role.id,
      });
      const learner = await mockEntity(models.Learner, {
        userId: user.id,
      });
      try {
        await service.authorizeLearner({
          learnerId: learner.id,
          token,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
  });
});
