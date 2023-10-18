// import { ConflictException, NotFoundException } from "@nestjs/common";
// import { ConfigModule } from "@nestjs/config";
// import { Test, TestingModule } from "@nestjs/testing";
// import { Connection, Model } from "mongoose";
// import { testEnvFilePath } from "../models/constants";
// import { Crawler } from "../models/Crawler";
// import { Publication } from "../models/Publication";
// import {
//   cleanCollection,
//   cleanCollections,
//   failTest,
//   getAll,
//   initTestEnv,
//   mockCrawler,
//   mockPublication,
//   randomValidMongoId,
// } from "../utils/test/testUtils";
// import { IPublicationService } from "./publication.interface";
// import { PublicationService } from "./publication.service";

// describe("PublicationService", () => {
//   type serviceInterface = IPublicationService;
//   type EntityType = Publication;
//   const Entity = Publication;
//   const mockEntity = mockPublication;
//   const serviceImplementation = PublicationService;
//   let models;
//   let service: serviceInterface;
//   let connection: Connection;
//   beforeAll(async () => {
//     const dbData = await initTestEnv();
//     connection = dbData.connection;
//     models = dbData.models;
//     const module: TestingModule = await Test.createTestingModule({
//       providers: [
//         {
//           provide: "serviceImplementation",
//           useFactory: (
//             publicationModel: Model<Publication>,
//             crawlerModel: Model<Crawler>,
//           ) => {
//             return new serviceImplementation(publicationModel, crawlerModel);
//           },
//           inject: ["publicationModel"],
//         },
//         {
//           provide: "publicationModel",
//           useValue: models.Publication,
//         },
//         {
//           provide: "crawlerModel",
//           useValue: models.Crawler,
//         },
//       ],
//       imports: [
//         ConfigModule.forRoot({
//           envFilePath: testEnvFilePath,
//         }),
//       ],
//     }).compile();

//     service = module.get<serviceInterface>("serviceImplementation");
//   });

//   afterAll(async () => {
//     await connection.close();
//   });

//   beforeEach(async () => {
//     await cleanCollections(Object.values(models));
//   });

//   afterEach(async () => {
//     await cleanCollections(Object.values(models));
//   });

//   it("should be defined", () => {
//     expect(service).toBeDefined();
//   });

//   describe("Create", () => {
//     it("Should throw an error if provided crawler doesn't exist", async () => {
//       try {
//         await service.create(
//           new Entity({
//             crawlerId: randomValidMongoId,
//             name: undefined,
//             url: undefined,
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Should throw an error if provided crawler is disabled", async () => {
//       const crawler = await mockCrawler(models.crawler, {
//         active: false,
//       });
//       try {
//         await service.create(
//           new Entity({
//             crawlerId: crawler.id,
//             name: undefined,
//             url: undefined,
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(ConflictException);
//       }
//     });
//     it("Should throw an error if provided data is invalid", async () => {
//       const crawler = await mockCrawler(models.crawler);
//       try {
//         await service.create(
//           new Entity({
//             crawlerId: crawler.id,
//             name: undefined,
//             url: undefined,
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(ConflictException);
//       }
//     });
//     it("Should create the publication if all data is valid", async () => {
//       const crawler = await mockCrawler(models.crawler);
//       const result = await service.create(
//         new Entity({
//           crawlerId: crawler.id,
//           name: "Adevarul",
//           url: "https://www.adevarul.ro/",
//         }),
//       );
//       expect(result.name).toEqual("Adevarul");
//       const all = await getAll<EntityType>(models.publication);
//       expect(all).toHaveLength(1);
//     });
//   });

//   describe("Delete", () => {
//     it("Should throw an error if publication is not found", async () => {
//       try {
//         await service.delete(randomValidMongoId);
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Shouldn't find the publication if provided id is wrong", async () => {
//       await mockEntity(models.publication);
//       try {
//         await service.delete(randomValidMongoId);
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Should find the publication if provided id is correct and delete it", async () => {
//       const { id } = await mockEntity(models.publication);
//       try {
//         const result = await service.delete(id);
//         expect(result.id).toEqual(id);
//         expect(await getAll<EntityType>(models.publication)).toHaveLength(0);
//         await service.delete(id);
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//   });

//   describe("Find one", () => {
//     it("Should throw an error if publication is not found", async () => {
//       try {
//         await service.findById(randomValidMongoId);
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Shouldn't find the publication if provided id is wrong", async () => {
//       await mockEntity(models.publication);
//       try {
//         await service.findById(randomValidMongoId);
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Should find the publication if provided id is correct", async () => {
//       const { id } = await mockEntity(models.publication);
//       try {
//         const result = await service.findById(id);
//         expect(result.id).toEqual(id);
//       } catch (err) {
//         failTest(false, err);
//       }
//     });
//   });

//   describe("Get all", () => {
//     it("Should not find any elements at first", async () => {
//       const results = await service.getAll();
//       expect(results).toHaveLength(0);
//     });
//     it("Should find one element if it is inserted", async () => {
//       await mockEntity(models.publication);
//       const results = await service.getAll();
//       expect(results).toHaveLength(1);
//     });
//     it("Should not find an element if it is deleted", async () => {
//       await cleanCollection(models.publication);
//       const results = await service.getAll();
//       expect(results).toHaveLength(0);
//     });
//   });

//   describe("Update", () => {
//     it("Should throw an error if provided crawler doesn't exist", async () => {
//       const crawler = await mockCrawler(models.crawler, {
//         active: false,
//       });
//       const publication = await mockEntity(models.publication, {
//         crawlerId: crawler.id,
//       });
//       try {
//         await service.update(
//           publication.id,
//           new Entity({
//             crawlerId: crawler._id.toString(),
//             name: "New publication",
//             url: "http://url.com",
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(ConflictException);
//       }
//     });
//     it("Should throw an error if provided crawler is disabled", async () => {
//       try {
//         await service.update(
//           randomValidMongoId,
//           new Entity({
//             crawlerId: randomValidMongoId,
//             name: "Publication name",
//             url: "http://url.com",
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Should throw an error if provided data is invalid", async () => {
//       const crawler = await mockCrawler(models.crawler);
//       try {
//         await service.update(
//           randomValidMongoId,
//           new Entity({
//             crawlerId: crawler.id,
//             name: null,
//             url: null,
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(ConflictException);
//       }
//     });
//     it("Should throw an error if provided publication doesn't exist", async () => {
//       const crawler = await mockCrawler(models.crawler);
//       try {
//         await service.update(
//           randomValidMongoId,
//           new Publication({
//             crawlerId: crawler.id,
//             name: "New publication",
//             url: "http://url.com",
//           }),
//         );
//         failTest();
//       } catch (err) {
//         expect(err).toBeInstanceOf(NotFoundException);
//       }
//     });
//     it("Should update if provided data is correct", async () => {
//       const crawler = await mockCrawler(models.crawler);
//       const publication = await mockEntity(models.publication);
//       try {
//         const result = await service.update(
//           publication.id,
//           new Publication({
//             crawlerId: crawler.id,
//             name: "New publication",
//             url: "http://url.com",
//           }),
//         );
//         expect(typeof result.id).toEqual("string");
//       } catch (err) {
//         failTest(false, err);
//       }
//     });
//   });
// });
