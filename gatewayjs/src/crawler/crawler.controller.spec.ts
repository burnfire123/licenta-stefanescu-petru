import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Crawler } from "../models/Crawler";
import { Publication } from "../models/Publication";
import { UserStatus } from "../models/User";
import {
  cleanCollections,
  failTest,
  getAll,
  mockCrawler,
  mockPublication,
  mockUser,
} from "../utils/test/testUtils";
import { CrawlerController } from "./crawler.controller";
import { CrawlerService } from "./crawler.service";

describe(Crawler.name, () => {
  let controller: CrawlerController;
  let connection: Connection;
  const mockEntity = mockCrawler;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CrawlerController],
      imports: commonModuleImports(
        "../../configs/test/test.env",
        databaseConfig,
      ),
      providers: [CrawlerService],
    }).compile();

    controller = module.get<CrawlerController>(CrawlerController);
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
            type: "aaa",
            active: false,
            currentUser: null,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Shouldn't create the crawler if provided currentUser isn't active", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.disabled,
      });
      await expect(
        controller.create(
          Object.assign({
            type: "aaa",
            active: false,
            currentUser: user,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the crawler if provided data is correct", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.active,
      });
      const result = await controller.create(
        Object.assign({
          type: "aaa",
          active: false,
          currentUser: user,
        }),
      );
      expect(result).toMatchObject({
        type: "aaa",
        active: false,
      });
      expect(result.user.id).toEqual(user.id);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if crawler is not found", async () => {
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the crawler if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.findById(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the crawler if provided id is correct", async () => {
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
      const crawler = await mockEntity(connection);
      await expect(
        controller.update(
          crawler.id,
          Object.assign({
            type: faker.number.float(),
            active: null,
            currentUser: null,
          }),
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should throw an error if provided crawler doesn't exist", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          Object.assign({
            type: "aaa",
            active: false,
            currentUser: user,
          }),
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if currentUser is disabled", async () => {
      const crawler = await mockEntity(connection, null, {
        status: UserStatus.disabled,
      });
      await expect(controller.update(crawler.id, crawler)).rejects.toThrow(
        ConflictException,
      );
    });
    it("Should update if provided data is correct", async () => {
      const crawler = await mockEntity(connection);
      try {
        const result = await controller.update(
          crawler.id,
          Object.assign({
            ...crawler,
            currentUser: crawler.user,
          }),
        );
        expect(typeof result.id).toBe("string");
      } catch (err) {
        failTest(false, err);
      }
    });
  });
  describe("Delete", () => {
    it("Should throw an error if crawler is not found", async () => {
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Shouldn't find the crawler if provided id is wrong", async () => {
      await mockEntity(connection);
      try {
        await controller.delete(faker.database.mongodbObjectId());
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the crawler if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      try {
        const result = await controller.delete(id);
        expect(typeof result.id).toBe("string");
        expect(result.id).toEqual(id);
        expect(await getAll(connection.models[Crawler.name])).toHaveLength(0);
        await controller.delete(id);
        failTest();
      } catch (err) {
        expect(err).toBeInstanceOf(NotFoundException);
      }
    });
    it("Should find the crawler if provided id is correct and delete it and delete crawler from its publications and from its user", async () => {
      const crawler = await mockEntity(connection);
      await Promise.all([
        mockPublication(connection, {
          crawler,
          url: faker.internet.url(),
          name: faker.lorem.word(),
        }),
        mockPublication(connection, {
          crawler,
          url: faker.internet.url(),
          name: faker.lorem.word(),
        }),
        mockPublication(connection, {
          crawler,
          url: faker.internet.url(),
          name: faker.lorem.word(),
        }),
        mockPublication(connection, {
          crawler,
          url: faker.internet.url(),
          name: faker.lorem.word(),
        }),
      ]);
      let publications = await getAll<Publication>(
        connection.models[Publication.name],
      );
      expect(
        publications.some(
          (p) => p.publicationCrawler?.crawler.id !== crawler.id,
        ),
      ).toBe(false);
      await expect(controller.delete(crawler.id)).resolves.toBeTruthy();
      publications = await getAll(connection.models[Publication.name]);
      expect(publications.some((p) => p.publicationCrawler !== null)).toBe(
        false,
      );
    });
  });
  describe("Update crawler status", () => {
    describe("Activate crawler", () => {
      it("Should throw an error if crawler isn't found", async () => {
        await expect(
          controller.activateCrawler(faker.database.mongodbObjectId()),
        ).rejects.toThrow(NotFoundException);
      });
      it("Should set active to true for a deactivated crawler", async () => {
        const crawler = await mockCrawler(connection, {
          active: false,
        });
        await expect(
          controller.activateCrawler(crawler.id),
        ).resolves.toMatchObject({
          id: crawler.id,
          active: true,
        });
      });
    });
    describe("Deactivate crawler", () => {
      it("Should throw an error if crawler isn't found", async () => {
        await expect(
          controller.deactivateCrawler(faker.database.mongodbObjectId()),
        ).rejects.toThrow(NotFoundException);
      });
      it("Should set active to false for an activated crawler", async () => {
        const crawler = await mockCrawler(connection);
        await expect(
          controller.deactivateCrawler(crawler.id),
        ).resolves.toMatchObject({
          id: crawler.id,
          active: false,
        });
      });
    });
  });
});
