import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Crawler, CrawlerDocument } from "../models/crawler";
import { Publication } from "../models/publication";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  findOneById,
  getAll,
  mockCrawler,
  mockPublication,
  expectControllerToNotFindById,
} from "../utils/test/testUtils";
import { PublicationController } from "./publication.controller";
import { PublicationService } from "./publication.service";

describe(Publication.name, () => {
  let controller: PublicationController;
  let connection: Connection;
  const mockEntity = mockPublication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PublicationController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [PublicationService],
    }).compile();

    controller = module.get<PublicationController>(PublicationController);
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
    it("Should throw an error if provided crawler doesn't exist", async () => {
      await expect(
        controller.create(
          {
            crawlerId: faker.database.mongodbObjectId(),
            name: faker.lorem.word(),
            url: faker.internet.url(),
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if provided crawler is disabled", async () => {
      const crawler = await mockCrawler(connection, {
        active: false,
      });
      await expect(
        controller.create(
          {
            crawlerId: crawler.id,
            name: faker.lorem.word(),
            url: faker.internet.url(),
          },
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(connection);
      await expect(
        controller.create(
          {
            crawlerId: crawler.id,
            name: undefined,
            url: undefined,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should create the publication if all data is valid", async () => {
      const crawler = await mockCrawler(connection);
      const name = faker.lorem.word();
      await expect(
        controller.create(
          {
            crawlerId: crawler.id,
            name,
            url: faker.internet.url(),
          },
        ),
      ).resolves.toMatchObject({
        name,
      });
    });
    it("Should create the publication if all data is valid and it should add the publication to the crawler", async () => {
      const crawler = await mockCrawler(connection);
      const name = faker.lorem.word();
      const result = await controller.create(
        {
          crawlerId: crawler.id,
          name,
          url: faker.internet.url(),
        },
      );
      expect(result.name).toEqual(name);
      expect(result.publicationCrawler.crawler.equals(crawler)).toBe(true);
      const newCrawler = await findOneById<CrawlerDocument>(
        connection.models[Crawler.name],
        crawler.id,
      );
      expect(newCrawler.publicationCrawlers).toHaveLength(1);
    });
  });

  describe("Find one", () => {
    it("Should throw an error if no id is provided", async () => {
      await expectControllerToNotFindById(controller, "");
    });
    it("Should throw an error if publication is not found", async () => {
      await expectControllerToNotFindRandomId(controller);
    });
    it("Shouldn't find the publication if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the publication if provided id is correct", async () => {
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
    });
    it("Should not find an element if it is deleted", async () => {
      await expectControllerToNotFindAnyElements(controller);
    });
  });
  describe("Update", () => {
    it("Should throw an error if provided data is invalid", async () => {
      const publication = await mockEntity(connection);
      await expect(
        controller.update(
          publication.id,
          {
            name: null,
            crawlerId: publication.publicationCrawler.crawler.id,
            url: ""
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      const crawler = await mockCrawler(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            name: faker.company.name(),
            url: faker.internet.url(),
            crawlerId: crawler.id
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const publication = await mockEntity(connection);
      const publicationObject = _.omit(publication.toObject(), ["_id", "__v", "createdAt", "updatedAt", "articles", "publicationCrawler"]);
      const result = await controller.update(
        publication.id,
        {
          ...publicationObject,
          crawlerId: publication.publicationCrawler.crawler.id,
          name: faker.company.name(),
          url: faker.internet.url(),
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if publication is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the publication if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the publication if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[Publication.name])).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
    });
    it("Should find the publication if provided id is correct, delete it, and delete references from crawler", async () => {
      const crawler = await mockCrawler(connection);
      const publication = await mockPublication(connection, {
        crawler,
      });
      await expect(controller.delete(publication.id)).resolves.toMatchObject({
        id: publication.id,
      });
      const newCrawler = await findOneById<CrawlerDocument>(
        connection.models[Crawler.name],
        crawler.id,
      );
      expect(newCrawler.publicationCrawlers).toHaveLength(0);
    });
  });
});
