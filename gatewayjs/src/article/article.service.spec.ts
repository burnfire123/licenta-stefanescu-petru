import { ConflictException, NotFoundException } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { Test, TestingModule } from "@nestjs/testing";
import { Db, MongoClient } from "mongodb";
import { Article } from "../models/Article";
import { envFilePath } from "../models/constants";
import { EntityName } from "../models/EntityName";
import { testDbConnectionProvider } from "../providers/db-provider/db-provider";
import {
  cleanCollection,
  cleanCollections,
  failTest,
  getAll,
  mockArticle,
  mockCrawler,
  mockPublication,
  randomValidMongoId,
} from "../utils/test/testUtils";
import { IArticleService } from "./article.interface";
import { ArticleService } from "./article.service";

describe("ArticleService", () => {
  type serviceInterface = IArticleService;
  type Entity = Article;
  const mockEntity = mockArticle;
  const serviceImplementation = ArticleService;
  const entityName: EntityName = "article";
  const collections: EntityName[] = [entityName, "publication", "crawler"];
  let service: serviceInterface;
  let dbClient: MongoClient;
  let dbConnection: Db;

  beforeAll(async () => {
    type DbAndClient = {
      client: MongoClient;
      db: Db;
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: "serviceImplementation",
          useFactory: (dbConnection: DbAndClient) => {
            return new serviceImplementation(dbConnection.db, null);
          },
          inject: ["testDbConnection"],
        },
        testDbConnectionProvider,
      ],
      imports: [
        ConfigModule.forRoot({
          envFilePath,
        }),
      ],
    }).compile();

    service = module.get<serviceInterface>("serviceImplementation");
    const dbAndClient = module.get<DbAndClient>("testDbConnection");
    dbClient = dbAndClient.client;
    dbConnection = dbAndClient.db;
  });

  afterAll(async () => {
    await dbClient.close();
  });

  beforeEach(async () => {
    await cleanCollections(dbConnection, collections);
  });

  afterEach(async () => {
    await cleanCollections(dbConnection, collections);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("Create", () => {
    it("Should throw an error if article has no content", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      try {
        await service.create({
          name: "Article",
          content: [],
          url: "http://url.com",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
        expect(err.response.error).toEqual("EMPTY_CONTENT");
      }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      try {
        await service.create({
          name: "Article",
          content: ["Sentence 1"],
          url: "http://url.com",
          publicationId: randomValidMongoId,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if publication's crawler is disabled", async () => {
      const crawler = await mockCrawler(dbConnection, {
        active: false,
      });
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      try {
        await service.create({
          name: "Article",
          content: [],
          url: "",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      try {
        await service.create({
          publicationId: publication._id.toString(),
          name: "",
          content: [],
          url: "",
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should create the article if all data is valid", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      const result = await service.create({
        publicationId: publication._id.toString(),
        name: "Article",
        content: ["Sentence 1"],
        url: "http://www.url.com/",
      });
      expect(typeof result._id).toEqual("string");
      expect(result.name).toEqual("Article");
      const all = await getAll<Entity>(dbConnection, entityName);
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
      await mockEntity(dbConnection);
      try {
        await service.delete(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the article if provided id is correct and delete it", async () => {
      const { _id } = await mockEntity(dbConnection);
      try {
        const result = await service.delete(_id.toString());
        expect(typeof result._id).toBe("string");
        expect(result._id).toEqual(_id.toString());
        expect(await getAll<Entity>(dbConnection, entityName)).toHaveLength(0);
        await service.delete(_id.toString());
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
      await mockEntity(dbConnection);
      try {
        await service.findById(randomValidMongoId);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the article if provided id is correct", async () => {
      const { _id } = await mockEntity(dbConnection);
      try {
        const result = await service.findById(_id.toString());
        expect(typeof result._id).toBe("string");
        expect(result._id).toEqual(_id.toString());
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
      await mockEntity(dbConnection);
      const results = await service.getAll();
      expect(results).toHaveLength(1);
      expect(results.some((r) => typeof r._id === "object")).toBeFalsy();
    });
    it("Should not find an element if it is deleted", async () => {
      await cleanCollection(dbConnection, entityName);
      const results = await service.getAll();
      expect(results).toHaveLength(0);
    });
  });

  describe("Update", () => {
    it("Should throw an error if article has no content", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      const article = await mockEntity(dbConnection, {
        publicationId: publication._id.toString(),
      });
      try {
        await service.update(article._id.toString(), {
          name: "Article",
          content: [],
          url: "http://url.com",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
        expect(err.response.error).toEqual("EMPTY_CONTENT");
      }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      const article = await mockEntity(dbConnection);
      try {
        await service.update(article._id.toString(), {
          name: "",
          content: [],
          url: "",
          publicationId: randomValidMongoId,
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided crawler is disabled", async () => {
      const crawler = await mockCrawler(dbConnection, {
        active: false,
      });
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      const article = await mockEntity(dbConnection, {
        publicationId: publication._id.toString(),
      });
      try {
        await service.update(article._id.toString(), {
          name: "Article",
          content: [],
          url: "http://url.com",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      try {
        await service.update(randomValidMongoId, {
          name: "",
          content: [],
          url: "",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided article doesn't exist", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      try {
        await service.update(randomValidMongoId, {
          name: "Article",
          content: ["Sentence 1"],
          url: "http://url.com",
          publicationId: publication._id.toString(),
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should update if provided data is correct", async () => {
      const crawler = await mockCrawler(dbConnection);
      const publication = await mockPublication(dbConnection, {
        crawlerId: crawler._id.toString(),
      });
      const article = await mockEntity(dbConnection, {
        publicationId: publication._id.toString(),
      });
      try {
        const result = await service.update(article._id.toString(), {
          name: "New publication",
          url: "http://url.com",
          content: ["Sentence 1"],
          publicationId: publication._id.toString(),
        });
        expect(typeof result._id).toBe("string");
      } catch (err) {
        console.error(err);
        failTest(false, err);
      }
    });
  });
});
