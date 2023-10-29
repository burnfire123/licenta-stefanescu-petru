import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import EventEmitter from "events";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Article } from "../models/Article";
import { commonModuleImports } from "../models/constants";
import { TrainData } from "../models/TrainData";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockArticle,
  mockTrainData,
} from "../utils/test/testUtils";
import { TrainDataController } from "./train-data.controller";
import {
  EventEmittingTrainDataService,
  TrainDataService,
} from "./train-data.service";

describe(TrainData.name, () => {
  let controller: TrainDataController;
  let connection: Connection;
  const mockEntity = mockTrainData;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrainDataController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [
        TrainDataService,
        {
          provide: "learnerEventEmitter",
          useValue: new EventEmitter(),
        },
        EventEmittingTrainDataService,
      ],
    }).compile();

    controller = module.get<TrainDataController>(TrainDataController);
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
      const article = await mockArticle(connection);
      await expect(
        controller.create(
          Object.assign({
            articleId: article.id,
            paragraph: null,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should not create the train data if provided article doesn't exist", async () => {
      await expect(
        controller.create(
          Object.assign({
            articleId: faker.database.mongodbObjectId(),
            paragraph: faker.lorem.paragraph(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should not create the train data if provided paragraph doesn't exist in article's content", async () => {
      const article = await mockArticle(connection);
      await expect(
        controller.create(
          Object.assign({
            articleId: article.id,
            paragraph: faker.lorem.paragraph(),
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the train data if provided data is correct", async () => {
      const paragraph = faker.lorem.paragraph();
      const article = await mockArticle(connection, {
        content: [paragraph],
      });
      await expect(
        controller.create(
          Object.assign({
            articleId: article.id,
            paragraph,
          }),
        ),
      ).resolves.toMatchObject({
        paragraph,
      });
    });
    it("Should create the train data and update article's references", async () => {
      const paragraph = faker.lorem.paragraph();
      const article = await mockArticle(connection, {
        content: [paragraph],
      });
      await controller.create(
        Object.assign({
          articleId: article.id,
          paragraph,
        }),
      );
      const newArticle = await findOneById<Article>(
        connection.models[Article.name],
        article.id,
      );
      expect(newArticle.trainingData).toHaveLength(1);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if train data is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the train data if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the train data if provided id is correct", async () => {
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
      const trainData = await mockEntity(connection);
      await expect(
        controller.update(
          trainData.id,
          Object.assign({
            paragraph: null,
            articleId: trainData.sourceArticle.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided train data doesn't exist", async () => {
      const trainData = await mockEntity(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            paragraph: trainData.sourceArticle.content[0],
            articleId: trainData.sourceArticle.id,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should not update the train data if provided article doesn't exist", async () => {
      const trainData = await mockTrainData(connection);
      await expect(
        controller.update(
          trainData.id,
          Object.assign({
            articleId: faker.database.mongodbObjectId(),
            paragraph: faker.lorem.paragraph(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should not update the train data if provided paragraph doesn't exist in article's content", async () => {
      const article = await mockArticle(connection);
      const trainData = await mockTrainData(connection);
      await expect(
        controller.update(
          trainData.id,
          Object.assign({
            articleId: article.id,
            paragraph: faker.lorem.paragraph(),
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should update if provided data is correct", async () => {
      const trainData = await mockEntity(connection);
      try {
        const result = await controller.update(
          trainData.id,
          Object.assign({
            ...trainData,
            articleId: trainData.sourceArticle.id,
            paragraph: trainData.sourceArticle.content[0],
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Delete", () => {
    it("Should throw an error if train data is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the train data if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the train data if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll(connection.models[TrainData.name])).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the train data if provided id is correct, delete it, and delete reference from article", async () => {
      const trainData = await mockTrainData(connection);
      await expect(controller.delete(trainData.id)).resolves.toBeTruthy();
      const newArticle = await findOneById<Article>(
        connection.models[Article.name],
        trainData.sourceArticle.id,
      );
      expect(newArticle.trainingData).toHaveLength(0);
    });
  });
});
