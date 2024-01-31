import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { Article } from "../models/Article";
import { commonModuleImports } from "../models/constants";
import { ContentFilterRuleMatchAction } from "../models/ContentFilter";
import { Publication } from "../models/Publication";
import { learnerEventEmitterProvider } from "../providers/learner-event-emitter/learner-event-emitter";
import {
  cleanCollections,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  findOneById,
  getAll,
  mockArticle,
  mockContentFilter,
  mockPublication,
  expectControllerToNotFindById,
} from "../utils/test/testUtils";
import { ArticleController } from "./article.controller";
import { ArticleService, EventEmittingArticleService } from "./article.service";

describe(ArticleController.name, () => {
  let controller: ArticleController;
  let connection: Connection;
  const mockEntity = mockArticle;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ArticleController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [
        ArticleService,
        learnerEventEmitterProvider,
        EventEmittingArticleService,
      ],
    }).compile();

    controller = module.get<ArticleController>(ArticleController);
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
    it("Should throw an error if article has no content", async () => {
      const publication = await mockPublication(connection);
      await expect(
        controller.create(
          Object.assign({
            name: "Article",
            content: [],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      await expect(
        controller.create(
          Object.assign({
            name: "Article",
            content: ["Sentence 1"],
            url: "http://url.com",
            publicationId: null,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if publication's crawler is disabled", async () => {
      const publication = await mockPublication(connection, null, {
        active: false,
      });
      await expect(
        controller.create(
          Object.assign({
            name: "Article",
            content: ["content"],
            url: "http://publication.ro/",
            publicationId: publication.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided data is invalid", async () => {
      const publication = await mockPublication(connection);
      await expect(
        controller.create(
          Object.assign({
            publicationId: publication.id,
            name: "",
            content: ["Content"],
            url: "",
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the article if all data is valid", async () => {
      const publication = await mockPublication(connection);
      const result = await controller.create(
        Object.assign({
          publicationId: publication.id,
          name: "Article",
          content: ["Sentence 1"],
          url: "http://www.url.com/",
        }),
      );
      expect(typeof result.id).toEqual("string");
      expect(result.name).toEqual("Article");
      const all = await getAll(connection.models[Article.name]);
      expect(all.length).toEqual(1);
    });
    it("Should create the article if all data is valid, and it should apply content filter rules on its content for delete action", async () => {
      await mockContentFilter(connection, {
        value: "Content that will be removed",
      });
      const publication = await mockPublication(connection);
      const result = await controller.create(
        Object.assign({
          publicationId: publication.id,
          name: "Article",
          content: [
            "Content that will remain",
            "Content that will be removed",
            "Content that should remain",
          ],
          url: "http://url.com",
        }),
      );
      expect(result.content).toHaveLength(2);
    });
    it("Should create the article if all data is valid, it should add a reference to publication, and it should apply content filter rules on its content for reject action", async () => {
      await mockContentFilter(connection, {
        value: "Content that will be removed",
        matchAction: ContentFilterRuleMatchAction.reject,
      });
      const publication = await mockPublication(connection);
      const result = await controller.create(
        Object.assign({
          publicationId: publication.id,
          name: "Article",
          content: [
            "Content that will remain",
            "Content that will be removed",
            "Content that should remain",
          ],
          url: "http://url.com",
        }),
      );
      expect(result.content).toHaveLength(2);
      expect(result.rejectedContent).toHaveLength(1);
      expect(result.publication.id).toBe(publication.id);
      const newPublication = await findOneById<Publication>(
        connection.models[Publication.name],
        publication.id,
      );
      expect(newPublication.articles).toHaveLength(1);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if no id is provided", async () => {
      await expectControllerToNotFindById(controller, "");
    });
    it("Should throw an error if article is not found", async () => {
      await expectControllerToNotFindRandomId(controller);
    });
    it("Shouldn't find the article if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the article if provided id is correct", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.findById(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
    });
  });
  describe("Get all", () => {
    it("Should not find any elements at first", async () => {
      await expect(controller.getAll()).resolves.toHaveLength(0);
    });
    it("Should find one element if it is inserted", async () => {
      await mockEntity(connection);
      const results = await controller.getAll();
      expect(results).toHaveLength(1);
      expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      await expect(controller.getAll()).resolves.toHaveLength(0);
    });
  });
  describe("Update", () => {
    it("Should throw an error if article has no content", async () => {
      const article = await mockEntity(connection);
      await expect(
        controller.update(
          article.id,
          Object.assign({
            name: faker.lorem.paragraph(),
            content: [],
            url: faker.internet.url(),
            publicationId: article.publication.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      const article = await mockEntity(connection);
      await expect(
        controller.update(
          article.id,
          Object.assign({
            name: faker.lorem.paragraph(),
            content: [faker.lorem.paragraph()],
            url: faker.internet.url(),
            publicationId: faker.database.mongodbObjectId(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided crawler is disabled", async () => {
      const article = await mockEntity(connection, null, null, {
        active: false,
      });
      await expect(
        controller.update(
          article.id,
          Object.assign({
            name: "Article",
            content: [],
            url: "http://url.com",
            publicationId: article.publication.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided data is invalid", async () => {
      const article = await mockEntity(connection);
      await expect(
        controller.update(
          article.id,
          Object.assign({
            name: null,
            content: [faker.lorem.paragraph()],
            url: faker.internet.url(),
            publicationId: article.publication.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided article doesn't exist", async () => {
      const publication = await mockPublication(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            name: "Article",
            content: ["Sentence 1"],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const article = await mockEntity(connection);
      await expect(
        controller.update(
          article.id,
          Object.assign({
            name: "New publication",
            url: "http://url.com",
            content: ["Sentence 1"],
            publicationId: article.publication.id,
          }),
        ),
      ).resolves.toBeTruthy();
    });
    it("Should update the article if all data is valid, and it should apply content filter rules on its content for delete action", async () => {
      await mockContentFilter(connection, {
        value: "Content that will be removed",
      });
      const article = await mockArticle(connection);
      const result = await controller.update(
        article.id,
        Object.assign({
          publicationId: article.publication.id,
          name: "Article",
          content: [
            "Content that will remain",
            "Content that will be removed",
            "Content that should remain",
          ],
          url: "http://url.com",
        }),
      );
      expect(result.content).toHaveLength(2);
    });
    it("Should update the article if all data is valid, and it should apply content filter rules on its content for reject action", async () => {
      await mockContentFilter(connection, {
        value: "Content that will be removed",
        matchAction: ContentFilterRuleMatchAction.reject,
      });
      const article = await mockArticle(connection);
      const result = await controller.update(
        article.id,
        Object.assign({
          publicationId: article.publication.id,
          name: "Article",
          content: [
            "Content that will remain",
            "Content that will be removed",
            "Content that should remain",
          ],
          url: "http://url.com",
        }),
      );
      expect(result.content).toHaveLength(2);
      expect(result.rejectedContent).toHaveLength(1);
    });
  });
  describe("Delete", () => {
    it("Should throw an error if article is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the article if provided id is wrong", async () => {
      await mockArticle(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the article if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(
        await getAll<Article>(connection.models[Article.name]),
      ).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the article if provided id is correct and delete it, and its reference from publication", async () => {
      const article = await mockEntity(connection);
      await expect(controller.delete(article.id)).resolves.toBeTruthy();
      const newPublication = await findOneById<Publication>(
        connection.models[Publication.name],
        article.publication.id,
      );
      expect(newPublication.articles).toHaveLength(0);
    });
  });
});
