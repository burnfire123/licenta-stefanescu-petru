import { faker } from "@faker-js/faker";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { getConnectionToken } from "@nestjs/mongoose";
import { Test, TestingModule } from "@nestjs/testing";
import _ from "lodash";
import { Connection } from "mongoose";
import { databaseConfig } from "../../configs/test/test.database.config";
import { commonModuleImports } from "../models/constants";
import { Crawler } from "../models/crawler";
import { Publication, PublicationDocument } from "../models/publication";
import { UserStatus } from "../models/user/UserStatus";
import {
  cleanCollections,
  expectControllerToNotFindAnyElements,
  expectControllerToNotFindRandomId,
  expectControllerToNotDeleteById,
  expectControllerToNotDeleteByRandomId,
  getAll,
  mockCrawler,
  mockPublication,
  mockUser,
  expectControllerToNotFindById,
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
          {
            type: "aaa",
            active: false,
            currentUser: null,
          },
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Shouldn't create the crawler if provided currentUser isn't active", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.disabled,
      });
      await expect(
        controller.create(
          {
            type: "aaa",
            active: false,
            currentUser: user,
          },
        ),
      ).rejects.toThrow(ConflictException);
    });
    it("Should create the crawler if provided data is correct", async () => {
      const user = await mockUser(connection, {
        status: UserStatus.active,
      });
      const result = await controller.create(
        {
          type: "aaa",
          active: false,
          currentUser: user,
        },
      );
      expect(result).toMatchObject({
        type: "aaa",
        active: false,
      });
      expect(result.user.id).toEqual(user.id);
    });
  });
  describe("Find one", () => {
    it("Should throw an error if no id is provided", async () => {
      await expectControllerToNotFindById(controller, "");
    });
    it("Should throw an error if crawler is not found", async () => {
      await expectControllerToNotFindRandomId(controller);
    });
    it("Shouldn't find the crawler if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotFindRandomId(controller);
    });
    it("Should find the crawler if provided id is correct", async () => {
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
      const crawler = await mockEntity(connection);
      await expect(
        controller.update(
          crawler.id,
          {
            type: faker.number.float() as unknown as string,
            active: null,
            currentUser: null,
          },
        ),
      ).rejects.toThrow();
    });
    it("Should throw an error if provided crawler doesn't exist", async () => {
      const user = await mockUser(connection);
      await expect(
        controller.update(
          faker.database.mongodbObjectId(),
          {
            type: "aaa",
            active: false,
            currentUser: user,
          },
        ),
      ).rejects.toThrow(NotFoundException);
    });
    it("Should throw an error if currentUser is disabled", async () => {
      const crawler = await mockEntity(connection, null, {
        status: UserStatus.disabled,
      });
      await expect(controller.update(crawler.id, {
        ...crawler,
        currentUser: crawler.user,
      })).rejects.toThrow();
    });
    it("Should update if provided data is correct", async () => {
      const crawler = await mockEntity(connection);
      const crawlerObject = _.omit(crawler.toObject(), ["_id", "__v", "createdAt", "updatedAt", "publicationCrawlers", "user"]);
      const result = await controller.update(
        crawler.id,
        {
          ...crawlerObject,
          type: crawlerObject.type!,
          currentUser: crawler.user,
        },
      );
      expect(typeof result.id).toBe("string");
    });
  });
  describe("Delete", () => {
    it("Should throw an error if crawler is not found", async () => {
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Shouldn't find the crawler if provided id is wrong", async () => {
      await mockEntity(connection);
      await expectControllerToNotDeleteByRandomId(controller);
    });
    it("Should find the crawler if provided id is correct and delete it", async () => {
      const { id } = await mockEntity(connection);
      const result = await controller.delete(id);
      expect(typeof result.id).toBe("string");
      expect(result.id).toEqual(id);
      expect(await getAll(connection.models[Crawler.name])).toHaveLength(0);
      await expectControllerToNotDeleteById(controller, id);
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
      let publications = await getAll<PublicationDocument>(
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
