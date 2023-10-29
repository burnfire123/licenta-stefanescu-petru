import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import EventEmitter from "events";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Target } from "../models/Target";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockTarget,
} from "../utils/test/testUtils";
import { TargetController } from "./target.controller";
import { EventEmittingTargetService, TargetService } from "./target.service";

describe(Target.name, () => {
  let controller: TargetController;
  let connection: Connection;
  const mockEntity = mockTarget;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TargetController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [
        TargetService,
        {
          provide: "learnerEventEmitter",
          useValue: new EventEmitter(),
        },
        EventEmittingTargetService,
      ],
    }).compile();

    controller = module.get<TargetController>(TargetController);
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
          Object.assign({
            name: null,
            type: null,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should not create the target if provided relations point to inexistent targets", async () => {
      await expect(
        controller.create(
          Object.assign({
            name: faker.person.fullName(),
            type: "politician",
            relations: [
              {
                otherId: faker.database.mongodbObjectId(),
                active: true,
                kind: "parent",
              },
            ],
          }),
        ),
      ).rejects.toThrowError(NotFoundException);
    });
    it("Should not create the target if provided relations would create a cyclic dependency", async () => {
      const target1 = await mockTarget(connection);
      const target2 = await mockTarget(connection, {
        relations: [
          {
            kind: "child",
            otherId: target1.id,
            active: true,
            data: {},
          },
        ],
      });
      await expect(
        controller.create(
          Object.assign({
            name: faker.person.fullName(),
            type: "politician",
            relations: [
              {
                otherId: target2.id,
                active: true,
                kind: "child",
              },
              {
                otherId: target1.id,
                active: true,
                kind: "child",
              },
            ],
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the target if provided data is correct", async () => {
      const name = faker.person.fullName();
      const birthYear = faker.date.anytime().getFullYear();
      await expect(
        controller.create(
          Object.assign({
            name,
            type: "politician",
            data: {
              birthYear,
            },
          }),
        ),
      ).resolves.toMatchObject({
        name,
        type: "politician",
        data: {
          birthYear,
        },
      });
    });
    it("Should create the target if provided data is correct and update relations for involved targets", async () => {
      const target1 = await mockTarget(connection);
      const target2 = await mockTarget(connection);
      const target3 = await mockTarget(connection);
      const name = faker.person.fullName();
      const birthYear = faker.date.anytime().getFullYear();
      await expect(
        controller.create(
          Object.assign({
            name,
            type: "party",
            data: {
              birthYear,
            },
            relations: [
              {
                otherId: target1.id,
                kind: "parent",
              },
              {
                otherId: target2.id,
                kind: "parent",
              },
              {
                otherId: target3.id,
                kind: "parent",
              },
            ],
          }),
        ),
      ).resolves.toBeTruthy();
      const all = await getAll<Target>(connection.models[Target.name]);
      expect(
        all.some((t) => t.relations.length !== 1 && t.relations.length !== 3),
      ).toBe(false);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if target is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the target if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the target if provided id is correct", async () => {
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
      const target = await mockEntity(connection);
      await expect(
        controller.update(
          target.id,
          Object.assign({
            name: null,
            type: null,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided target doesn't exist", async () => {
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            name: faker.person.fullName(),
            type: "politician",
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should not update the target if provided relations point to inexistent targets", async () => {
      const target = await mockTarget(connection);
      await expect(
        controller.update(
          target.id,
          Object.assign({
            name: faker.person.fullName(),
            type: "politician",
            relations: [
              {
                otherId: faker.database.mongodbObjectId(),
                active: true,
                kind: "parent",
              },
            ],
          }),
        ),
      ).rejects.toThrowError(NotFoundException);
    });
    it("Should not update the target if provided relations would create a cyclic dependency", async () => {
      const target1 = await mockTarget(connection);
      const target2 = await mockTarget(connection, {
        relations: [
          {
            kind: "child",
            otherId: target1.id,
            active: true,
            data: {},
          },
        ],
      });
      const targetToUpdate = await mockTarget(connection);
      await expect(
        controller.update(
          targetToUpdate.id,
          Object.assign({
            ...targetToUpdate,
            name: faker.person.fullName(),
            type: "politician",
            relations: [
              {
                otherId: target2.id,
                active: true,
                kind: "child",
              },
              {
                otherId: target1.id,
                active: true,
                kind: "child",
              },
            ],
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should update if provided data is correct", async () => {
      const target = await mockEntity(connection);
      try {
        const result = await controller.update(
          target.id,
          Object.assign({
            ...target,
            name: faker.company.name(),
            type: "company",
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Delete", () => {
    it("Should throw an error if target is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the target if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the target if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll(connection.models[Target.name])).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the target if provided id is correct, delete it, and delete references based on relations", async () => {
      const target1 = await mockTarget(connection);
      const target2 = await mockTarget(connection, {
        relations: [
          {
            active: true,
            data: {},
            kind: "parent",
            otherId: target1.id,
          },
        ],
      });
      const target3 = await mockTarget(connection, {
        relations: [
          {
            active: true,
            data: {},
            kind: "parent",
            otherId: target1.id,
          },
        ],
      });
      await expect(controller.delete(target1.id)).resolves.toBeTruthy();
      const newTarget2 = await findOneById<Target>(
        connection.models[Target.name],
        target2.id,
      );
      const newTarget3 = await findOneById<Target>(
        connection.models[Target.name],
        target3.id,
      );
      expect(newTarget2.relations).toHaveLength(0);
      expect(newTarget3.relations).toHaveLength(0);
    });
  });
});
