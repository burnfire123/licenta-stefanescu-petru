import { ConflictException, NotFoundException } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection, Model } from "mongoose";
import { Article } from "../models/Article";
import { testEnvFilePath } from "../models/constants";
import { ContentFilterRule, RejectedContent } from "../models/ContentFilter";
import { Crawler } from "../models/Crawler";
import { Publication } from "../models/Publication";
import {
  cleanCollection,
  cleanCollections,
  failTest,
  getAll,
  initTestEnv,
  mockArticle,
  mockCrawler,
  mockPublication,
  randomValidMongoId,
} from "../utils/test/testUtils";
import { IArticleService } from "./article.interface";
import { ArticleService } from "./article.service";

describe("ArticleService", () => {
  type serviceInterface = IArticleService;
  type EntityType = Article;
  const Entity = Article;
  const mockEntity = mockArticle;
  const serviceImplementation = ArticleService;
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
            articleModel: Model<Article>,
            publicationModel: Model<Publication>,
            crawlerModel: Model<Crawler>,
            rejectedContentModel: Model<RejectedContent>,
            contentFilterModel: Model<ContentFilterRule>,
          ) => {
            return new serviceImplementation(
              articleModel,
              publicationModel,
              crawlerModel,
              rejectedContentModel,
              contentFilterModel,
              null,
            );
          },
          inject: [
            "articleModel",
            "publicationModel",
            "crawlerModel",
            "rejectedContentModel",
            "contentFilterModel",
          ],
        },
        {
          provide: "articleModel",
          useValue: models.Article,
        },
        {
          provide: "crawlerModel",
          useValue: models.Crawler,
        },
        {
          provide: "rejectedContentModel",
          useValue: models.RejectedContent,
        },
        {
          provide: "contentFilterModel",
          useValue: models.ContentFilterRule,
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
    it("Should throw an error if article has no content", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      try {
        await service.create(
          new Entity({
            name: "Article",
            content: [],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
        expect(err.response.error).toEqual("EMPTY_CONTENT");
      }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      try {
        await service.create(
          new Article({
            name: "Article",
            content: ["Sentence 1"],
            url: "http://url.com",
            publicationId: randomValidMongoId,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if publication's crawler is disabled", async () => {
      const crawler = await mockCrawler(models.Crawler, {
        active: false,
      });
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      try {
        await service.create(
          new Article({
            name: "Article",
            content: [],
            url: "",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      try {
        await service.create(
          new Entity({
            publicationId: publication.id,
            name: "",
            content: [],
            url: "",
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should create the article if all data is valid", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      const result = await service.create(
        new Entity({
          publicationId: publication.id,
          name: "Article",
          content: ["Sentence 1"],
          url: "http://www.url.com/",
        }),
      );
      expect(typeof result.id).toEqual("string");
      expect(result.name).toEqual("Article");
      const all = await getAll<EntityType>(models.Article);
      expect(all.length).toEqual(1);
    });
  });

  describe("Delete", () => {
    it("Should throw an error if article is not found", async () => {
      try {
        await service.delete(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the article if provided id is wrong", async () => {
      await mockEntity(models.Article);
      try {
        await service.delete(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the article if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(models.Article);
      try {
        const result = await service.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll<EntityType>(models.Article)).toHaveLength(0);
        await service.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
  });

  describe("Find one", () => {
    it("Should throw an error if article is not found", async () => {
      try {
        await service.findById(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the article if provided id is wrong", async () => {
      await mockEntity(models.Article);
      try {
        await service.findById(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the article if provided id is correct", async () => {
      const { id } = await mockEntity(models.Article);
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
      await mockEntity(models.Article);
      const results = await service.getAll();
      expect(results).toHaveLength(1);
      expect(results.some((r) => typeof r.id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      await cleanCollection(models.Article);
      const results = await service.getAll();
      expect(results).toHaveLength(0);
    });
  });

  describe("Update", () => {
    it("Should throw an error if article has no content", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      const article = await mockEntity(models.Article, {
        publicationId: publication.id,
      });
      try {
        await service.update(
          article.id,
          new Article({
            name: "Article",
            content: [],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
        expect(err.response.error).toEqual("EMPTY_CONTENT");
      }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      const article = await mockEntity(models.Article);
      try {
        await service.update(
          article.id,
          new Article({
            name: "",
            content: [],
            url: "",
            publicationId: randomValidMongoId,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided crawler is disabled", async () => {
      const crawler = await mockCrawler(models.Crawler, {
        active: false,
      });
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      const article = await mockEntity(models.Article, {
        publicationId: publication.id,
      });
      try {
        await service.update(
          article.id,
          new Article({
            name: "Article",
            content: [],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      try {
        await service.update(
          randomValidMongoId,
          new Article({
            name: "",
            content: [],
            url: "",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided article doesn't exist", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      try {
        await service.update(
          randomValidMongoId,
          new Article({
            name: "Article",
            content: ["Sentence 1"],
            url: "http://url.com",
            publicationId: publication.id,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should update if provided data is correct", async () => {
      const crawler = await mockCrawler(models.Crawler);
      const publication = await mockPublication(models.Publication, {
        crawlerId: crawler.id,
      });
      const article = await mockEntity(models.Publication, {
        publicationId: publication.id,
      });
      try {
        const result = await service.update(
          article.id,
          new Article({
            name: "New publication",
            url: "http://url.com",
            content: ["Sentence 1"],
            publicationId: publication.id,
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        console.error(err);
        failTest(false, err);
      }
    });
  });
});
