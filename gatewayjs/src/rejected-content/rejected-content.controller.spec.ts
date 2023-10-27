import { faker } from "@faker-js/faker";
import { NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { ArticleService } from "../article/article.service";
import { Article } from "../models/Article";
import { commonModuleImports } from "../models/constants";
import { ContentFilterRule, RejectedContent } from "../models/ContentFilter";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockRejectedContent,
} from "../utils/test/testUtils";
import { RejectedContentController } from "./rejected-content.controller";
import { RejectedContentService } from "./rejected-content.service";

describe(RejectedContent.name, () => {
  let controller: RejectedContentController;
  let connection: Connection;
  const mockEntity = mockRejectedContent;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RejectedContentController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [
        RejectedContentService,
        ArticleService,
        {
          provide: "rmqConnection",
          useValue: null,
        },
      ],
    }).compile();

    controller = module.get<RejectedContentController>(
      RejectedContentController,
    );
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

  describe("Find one", () => {
    it("Should throw an error if rejected content is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the rejected content if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the rejected content if provided id is correct", async () => {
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
  describe("Delete", () => {
    it("Should throw an error if rejected content is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the rejected content if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the rejected content if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(
          await getAll(connection.models[RejectedContent.name]),
        ).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the rejected content if provided id is correct, delete it, and delete references from crawler", async () => {
      const rejectedContent = await mockEntity(connection);
      await expect(
        controller.delete(rejectedContent.id),
      ).resolves.toMatchObject({
        id: rejectedContent.id,
      });
      const newArticle = await findOneById<Article>(
        connection.models[Article.name],
        rejectedContent.article.id,
      );
      expect(newArticle.rejectedContent).toHaveLength(0);
    });
  });
  describe("Revert rejected content", () => {
    it("Should throw an error if no id is provided", async () => {
      await expect(
        controller.revertRejectedContent(faker.database.mongodbObjectId()),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided id doesn't exist", async () => {
      await mockRejectedContent(connection);
      await expect(
        controller.revertRejectedContent(faker.database.mongodbObjectId()),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if rejected content's article doesn't exist", async () => {
      const rejectedContent = await mockRejectedContent(
        connection,
        Object.assign({
          article: faker.database.mongodbObjectId(),
        }),
      );
      await expect(
        controller.revertRejectedContent(rejectedContent.id),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should delete the rejected content, the article should have the new content and no rejected content assigned, and the content filter shouldn't have the deleted rejected content", async () => {
      const content = faker.lorem.sentence();
      const rejectedContent = await mockRejectedContent(connection, {
        content,
      });
      await expect(
        controller.revertRejectedContent(rejectedContent.id),
      ).resolves.toBeTruthy();
      const newArticle = await findOneById<Article>(
        connection.models[Article.name],
        rejectedContent.article.id,
      );
      expect(newArticle.rejectedContent).toHaveLength(0);
      expect(newArticle.content).toHaveLength(2);
      expect(newArticle.content.some((c) => c === content)).toBe(true);
      const newContentFilter = await findOneById<ContentFilterRule>(
        connection.models[ContentFilterRule.name],
        rejectedContent.rejectionRule.id,
      );
      expect(newContentFilter.rejectedContent).toHaveLength(0);
    });
  });
});
