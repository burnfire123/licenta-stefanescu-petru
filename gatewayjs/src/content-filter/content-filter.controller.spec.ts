import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Article } from "../models/Article";
import { commonModuleImports } from "../models/constants";
import {
  ContentFilterRule,
  ContentFilterRuleMatchAction,
  ContentFilterRuleType,
  RejectedContent,
} from "../models/ContentFilter";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockArticle,
  mockContentFilter,
} from "../utils/test/testUtils";
import { ContentFilterController } from "./content-filter.controller";
import { ContentFilterService } from "./content-filter.service";

describe(ContentFilterController.name, () => {
  let controller: ContentFilterController;
  let connection: Connection;
  const mockEntity = mockContentFilter;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContentFilterController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [ContentFilterService],
    }).compile();

    controller = module.get<ContentFilterController>(ContentFilterController);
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
      try {
        await controller.create(
          Object.assign({
            name: "filter",
            type: "aaa",
            value: "bbb",
            matchAction: "ccc",
          }),
        );
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should create the content filter if provided data is correct", async () => {
      try {
        await controller.create(
          Object.assign({
            name: "filter",
            type: "exact",
            value: "content",
            matchAction: "delete",
          }),
        );
      } catch (err) {
        failTest(false, err);
      }
    });
    it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should add rejected contents for type exact", async () => {
      const article1 = await mockArticle(connection, {
        content: ["Content to stay", "Content to remove"],
      });
      const article2 = await mockArticle(connection, {
        content: ["Content to remove", "One content to stay"],
      });
      try {
        const result = await controller.create(
          Object.assign({
            name: "filter",
            type: "exact",
            value: "Content to remove",
            matchAction: "reject",
          }),
        );
        expect(result.rejectedContent).toHaveLength(2);
        expect(result.rejectedContent[0].article.id).toEqual(article1.id);
        expect(result.rejectedContent[1].article.id).toEqual(article2.id);
      } catch (err) {
        failTest(false, err);
      }
    });
    it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should add rejected contents for type regex", async () => {
      const article1 = await mockArticle(connection, {
        content: ["Content to stay", "Content to remove 123"],
      });
      const article2 = await mockArticle(connection, {
        content: ["Content to 4444 remove", "One content to stay"],
      });
      try {
        const result = await controller.create(
          Object.assign({
            name: "filter",
            type: "regex",
            value: "[a-z] [0-9]{3,5}",
            matchAction: "reject",
          }),
        );
        expect(result.rejectedContent).toHaveLength(2);
        expect(result.rejectedContent[0].article.id).toEqual(article1.id);
        expect(result.rejectedContent[1].article.id).toEqual(article2.id);
      } catch (err) {
        failTest(false, err);
      }
    });
    it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should delete contents for type exact", async () => {
      const article1 = await mockArticle(connection, {
        content: ["Content to stay", "Content to remove"],
      });
      const article2 = await mockArticle(connection, {
        content: ["Content to remove", "One content to stay"],
      });
      try {
        const result = await controller.create(
          Object.assign({
            name: "filter",
            type: "exact",
            value: "Content to remove",
            matchAction: ContentFilterRuleMatchAction.delete,
          }),
        );
        expect(result.rejectedContent).toHaveLength(0);
        const newArticle1 = await findOneById<Article>(
          connection.models[Article.name],
          article1.id,
        );
        const newArticle2 = await findOneById<Article>(
          connection.models[Article.name],
          article2.id,
        );
        expect(newArticle1.content).toHaveLength(1);
        expect(newArticle1.rejectedContent).toHaveLength(0);
        expect(newArticle2.content).toHaveLength(1);
        expect(newArticle2.rejectedContent).toHaveLength(0);
      } catch (err) {
        failTest(false, err);
      }
    });
    it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should delete contents for type regex", async () => {
      const article1 = await mockArticle(connection, {
        content: ["Content to stay", "A!123 content to remove"],
      });
      const article2 = await mockArticle(connection, {
        content: ["@!4444 content to remove", "One content to stay"],
      });
      try {
        const result = await controller.create(
          Object.assign({
            name: "filter",
            type: "regex",
            value: "^[^a-z]![0-9]+",
            matchAction: ContentFilterRuleMatchAction.delete,
          }),
        );
        expect(result.rejectedContent).toHaveLength(0);
        const newArticle1 = await findOneById<Article>(
          connection.models[Article.name],
          article1.id,
        );
        const newArticle2 = await findOneById<Article>(
          connection.models[Article.name],
          article2.id,
        );
        expect(newArticle1.content).toHaveLength(1);
        expect(newArticle1.rejectedContent).toHaveLength(0);
        expect(newArticle2.content).toHaveLength(1);
        expect(newArticle2.rejectedContent).toHaveLength(0);
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Find one", () => {
    it("Should throw an error if content filter is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the content filter if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the content filter if provided id is correct", async () => {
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
      const contentFilter = await mockEntity(connection);
      try {
        await controller.update(
          contentFilter.id,
          Object.assign({
            name: "",
            value: "",
            matchAction: "blabla",
            type: "abc",
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided article doesn't exist", async () => {
      try {
        await controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            name: "Content filter",
            value: "Content to remove",
            matchAction: "delete",
            type: "exact",
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should update if provided data is correct", async () => {
      const contentFilter = await mockEntity(connection);
      try {
        const result = await controller.update(
          contentFilter.id,
          Object.assign({
            name: "Content filter",
            value: "Content to remove",
            matchAction: "delete",
            type: "exact",
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Apply filter", () => {
    it("Should throw an error if no ruleId is provided", async () => {
      await expect(
        controller.applyFilter({ ruleId: undefined }),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should apply a filter to all articles. Match action: delete, type: exact", async () => {
      const contentFilter = await mockEntity(connection, {
        matchAction: ContentFilterRuleMatchAction.delete,
        type: ContentFilterRuleType.exact,
        value: "Content to remove",
      });
      await Promise.all([
        mockArticle(connection, {
          content: ["Content 1", "content 2", "Content to remove"],
        }),
        mockArticle(connection, {
          content: ["Content 3", "Content to remove", "Content to remove"],
        }),
        mockArticle(connection, {
          content: [
            "Content to remove",
            "Sentence that represents an article content",
          ],
        }),
      ]);
      await controller.applyFilter({ ruleId: contentFilter.id });
      const articles = await getAll<Article>(connection.models[Article.name]);
      expect(
        articles.find((a) => a.content.find((c) => c === "Content to remove")),
      ).toBeUndefined();
      expect(
        articles.find((a) => a.rejectedContent.length !== 0),
      ).toBeUndefined();
    });
    it("Should apply a filter to all articles. Match action: delete, type: regex", async () => {
      const contentFilter = await mockEntity(connection, {
        matchAction: ContentFilterRuleMatchAction.delete,
        type: ContentFilterRuleType.regex,
        value: "^Content to",
      });
      await Promise.all([
        mockArticle(connection, {
          content: ["Content 1", "content 2", "Content to remove"],
        }),
        mockArticle(connection, {
          content: ["Content 3", "Content to remove", "Content to remove"],
        }),
        mockArticle(connection, {
          content: [
            "Content to remove",
            "Sentence that represents an article content",
          ],
        }),
      ]);
      await controller.applyFilter({ ruleId: contentFilter.id });
      const articles = await getAll<Article>(connection.models[Article.name]);
      expect(
        articles.find((a) => a.content.find((c) => /^Content to/.test(c))),
      ).toBeUndefined();
      expect(
        articles.find((a) => a.rejectedContent.length !== 0),
      ).toBeUndefined();
    });
    it("Should apply a filter to all articles. Match action: reject, type: exact", async () => {
      const contentFilter = await mockEntity(connection, {
        matchAction: ContentFilterRuleMatchAction.reject,
        type: ContentFilterRuleType.exact,
        value: "Content to remove",
      });
      await Promise.all([
        mockArticle(connection, {
          content: ["Content 1", "content 2", "Content to remove"],
        }),
        mockArticle(connection, {
          content: ["Content 3", "Content to remove", "Content to remove"],
        }),
        mockArticle(connection, {
          content: [
            "Content to remove",
            "Sentence that represents an article content",
          ],
        }),
      ]);
      await controller.applyFilter({ ruleId: contentFilter.id });
      const articles = await getAll<Article>(connection.models[Article.name]);
      expect(
        articles.find((a) => a.content.find((c) => c === "Content to remove")),
      ).toBeUndefined();
      expect(
        articles.find((a) => a.rejectedContent.length === 0),
      ).toBeUndefined();
    });
    it("Should apply a filter to all articles. Match action: reject, type: regex", async () => {
      const contentFilter = await mockEntity(connection, {
        matchAction: ContentFilterRuleMatchAction.reject,
        type: ContentFilterRuleType.regex,
        value: "^Content to",
      });
      await Promise.all([
        mockArticle(connection, {
          content: ["Content 1", "content 2", "Content to remove"],
        }),
        mockArticle(connection, {
          content: ["Content 3", "Content to remove", "Content to remove"],
        }),
        mockArticle(connection, {
          content: [
            "Content to remove",
            "Sentence that represents an article content",
          ],
        }),
      ]);
      await controller.applyFilter({ ruleId: contentFilter.id });
      const articles = await getAll<Article>(connection.models[Article.name]);
      expect(
        articles.find((a) => a.content.find((c) => /^Content to/.test(c))),
      ).toBeUndefined();
      expect(
        articles.find((a) => a.rejectedContent.length === 0),
      ).toBeUndefined();
    });
  });
  describe("Apply filters", () => {
    it("Should apply all filters to all articles", async () => {
      await Promise.all([
        mockArticle(connection, {
          content: ["Content that should be rejected"],
        }),
        mockArticle(connection, {
          content: ["Content that shouldn't be rejected"],
        }),
        mockArticle(connection, {
          content: [
            "Exact match content",
            "Exact match content that should be deleted",
          ],
        }),
      ]);
      // Adding content filters without filtering mechanisms
      await Promise.all([
        mockEntity(connection, {
          matchAction: ContentFilterRuleMatchAction.reject,
          type: ContentFilterRuleType.regex,
          value: " should ",
        }),
        mockEntity(connection, {
          matchAction: ContentFilterRuleMatchAction.reject,
          type: ContentFilterRuleType.exact,
          value: "Exact match content",
        }),
        mockEntity(connection, {
          matchAction: ContentFilterRuleMatchAction.delete,
          type: ContentFilterRuleType.exact,
          value: "Exact match content that should be deleted",
        }),
      ]);
      await controller.applyFilters();
      const articles = await getAll<Article>(connection.models[Article.name]);
      expect(
        articles.some((a) =>
          a.content.find((c) => c === "Content that shouldn't be rejected"),
        ),
      ).toBe(true);
      await expect(
        getAll<RejectedContent>(connection.models[RejectedContent.name]),
      ).resolves.toHaveLength(2);
    });
  });
  describe("Delete", () => {
    it("Should throw an error if content filter is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the content filter if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the content filter if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(
          await getAll(connection.models[ContentFilterRule.name]),
        ).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
  });
});
