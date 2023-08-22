import { ConflictException } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { Test, TestingModule } from "@nestjs/testing";
import { Db, MongoClient } from "mongodb";
import { NotFoundError } from "rxjs";
import { Article } from "../models/Article";
import { envFilePath } from "../models/constants";
import { EntityName } from "../models/EntityName";
import { testDbConnectionProvider } from "../providers/db-provider/db-provider";
import {
  cleanCollections,
  failTest,
  getAll,
  mockCrawler,
  mockPublication,
} from "../utils/test/testUtils";
import { IArticleService } from "./article.interface";
import { ArticleService } from "./article.service";

describe("ArticleService", () => {
  type serviceInterface = IArticleService;
  type Entity = Article;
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
        expect(err.error).toEqual("EMPTY_CONTENT");
      }
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      try {
        await service.create({
          name: "Article",
          content: ["Sentence 1"],
          url: "http://url.com",
          publicationId: "53",
        });
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundError);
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
      expect(result.name).toEqual("Article");
      const all = await getAll<Entity>(dbConnection, entityName);
      expect(all.length).toEqual(1);
    });
  });
});
