import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Crawler } from "../models/Crawler";
import { Publication } from "../models/Publication";
import {
  cleanCollections,
  failTest,
  findOneById,
  getAll,
  mockCrawler,
  mockPublication,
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
      try {
        await controller.create(
          Object.assign({
            crawlerId: faker.database.mongodbObjectId(),
            name: faker.lorem.word(),
            url: faker.internet.url(),
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should throw an error if provided crawler is disabled", async () => {
      const crawler = await mockCrawler(connection, {
        active: false,
      });
      try {
        await controller.create(
          Object.assign({
            crawlerId: crawler.id,
            name: faker.lorem.word(),
            url: faker.internet.url(),
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should throw an error if provided data is invalid", async () => {
      const crawler = await mockCrawler(connection);
      try {
        await controller.create(
          Object.assign({
            crawlerId: crawler.id,
            name: undefined,
            url: undefined,
          }),
        );
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(ConflictException);
      }
    });
    it("Should create the publication if all data is valid", async () => {
      const crawler = await mockCrawler(connection);
      const name = faker.lorem.word();
      await expect(
        controller.create(
          Object.assign({
            crawlerId: crawler.id,
            name,
            url: faker.internet.url(),
          }),
        ),
      ).resolves.toMatchObject({
        name,
      });
    });
    it("Should create the publication if all data is valid and it should add the publication to the crawler", async () => {
      const crawler = await mockCrawler(connection);
      const name = faker.lorem.word();
      const result = await controller.create(
        Object.assign({
          crawlerId: crawler.id,
          name,
          url: faker.internet.url(),
        }),
      );
      expect(result.name).toEqual(name);
      expect(result.publicationCrawler.crawler.equals(crawler)).toBe(true);
      const newCrawler = await findOneById<Crawler>(
        connection.models[Crawler.name],
        crawler.id,
      );
      expect(newCrawler.publicationCrawlers).toHaveLength(1);
    });
  });

  describe("Find one", () => {
    it("Should throw an error if publication is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the publication if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the publication if provided id is correct", async () => {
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
      const publication = await mockEntity(connection);
      await expect(
        controller.update(
          publication.id,
          Object.assign({
            name: null,
            crawlerId: publication.publicationCrawler.crawler.id,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided publication doesn't exist", async () => {
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            name: faker.company.name(),
            url: faker.internet.url(),
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should update if provided data is correct", async () => {
      const publication = await mockEntity(connection);
      try {
        const result = await controller.update(
          publication.id,
          Object.assign({
            ...publication,
            crawlerId: publication.publicationCrawler.crawler.id,
            name: faker.company.name(),
            url: faker.internet.url(),
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Delete", () => {
    it("Should throw an error if publication is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the publication if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the publication if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll(connection.models[Publication.name])).toHaveLength(
          0,
        );
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the publication if provided id is correct, delete it, and delete references from crawler", async () => {
      const crawler = await mockCrawler(connection);
      const publication = await mockPublication(connection, {
        crawler,
      });
      await expect(controller.delete(publication.id)).resolves.toMatchObject({
        id: publication.id,
      });
      const newCrawler = await findOneById<Crawler>(
        connection.models[Crawler.name],
        crawler.id,
      );
      expect(newCrawler.publicationCrawlers).toHaveLength(0);
    });
  });
});
