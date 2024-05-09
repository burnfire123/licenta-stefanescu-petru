import { Test, TestingModule } from "@nestjs/testing";
import { PublicationsController } from "./publications.controller";
import { PublicationsModule } from "../publications.module";
import { DatabaseService } from "../../database/database.service";
import { faker } from "@faker-js/faker";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockCrawler, mockPublication } from "../../utils/test/testUtils";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import { CrawlerRepository } from "../../crawlers/repositories/crawler.repository";
import { IPublicationRepository } from "../repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "../repositories/publication.repository";

describe("PublicationsController", () => {
	let controller: PublicationsController;
	let databaseService: DatabaseService;
	let crawlerRepository: ICrawlerRepository;
	let app: INestApplication;
	let publicationRepository: IPublicationRepository;
	const mockEntity = mockPublication;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [PublicationsModule],
		}).compile();

		controller = module.get<PublicationsController>(PublicationsController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		crawlerRepository = module.get<ICrawlerRepository>(CrawlerRepository);
		publicationRepository = module.get<IPublicationRepository>(PublicationRepository);
		app = module.createNestApplication();
	});

	afterAll(async () => {
		await databaseService.$disconnect();
		await app.close();
	});

	beforeEach(async () => {
		await databaseService.clearDatabase();
	});
	afterEach(async () => {
		await databaseService.clearDatabase();
	});
	it("should be defined", () => {
		expect(controller).toBeDefined();
	});

	describe("Create", () => {
		it("Should throw an error if provided crawler doesn't exist", async () => {
			await expect(
				controller.create({
					crawlerId: faker.string.uuid(),
					name: faker.lorem.word(),
					url: faker.internet.url(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided crawler is disabled", async () => {
			const crawler = await mockCrawler(databaseService, {
				active: false,
			});
			await expect(
				controller.create({
					crawlerId: crawler.id,
					name: faker.lorem.word(),
					url: faker.internet.url(),
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided data is invalid", async () => {
			const crawler = await mockCrawler(databaseService);
			await expect(
				controller.create({
					crawlerId: crawler.id,
					name: undefined,
					url: undefined,
				}),
			).rejects.toThrow();
		});
		it("Should create the publication if all data is valid", async () => {
			const crawler = await mockCrawler(databaseService);
			const name = faker.lorem.word();
			await expect(
				controller.create({
					crawlerId: crawler.id,
					name,
					url: faker.internet.url(),
				}),
			).resolves.toMatchObject({
				name,
			});
		});
		it("Should create the publication if all data is valid and it should add the publication to the crawler", async () => {
			const crawler = await mockCrawler(databaseService);
			const name = faker.lorem.word();
			const result = await controller.create({
				crawlerId: crawler.id,
				name,
				url: faker.internet.url(),
			});
			expect(result.name).toEqual(name);
			expect(result.crawlerId).toBe(crawler.id);
			const newCrawler = await findOneById<Crawler>(
				crawlerRepository,
				crawler.id,
			);
			expect(newCrawler.publications).toHaveLength(1);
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
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the publication if provided id is correct", async () => {
			const { id } = await mockEntity(databaseService);
			await expect(controller.findById(id)).resolves.toBeTruthy();
		});
	});
	describe("Get all", () => {
		it("Should not find any elements at first", async () => {
			await expectControllerToNotFindAnyElements(controller);
		});
		it("Should find one element if it is inserted", async () => {
			await mockEntity(databaseService);
			const results = await controller.getAll();
			expect(results).toHaveLength(1);
		});
		it("Should not find an element if it is deleted", async () => {
			await expectControllerToNotFindAnyElements(controller);
		});
	});
	describe("Update", () => {
		it("Should throw an error if provided data is invalid", async () => {
			const publication = await mockEntity(databaseService);
			await expect(
				controller.update(publication.id, {
					name: null,
					crawlerId: publication.crawlerId,
					url: "",
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided publication doesn't exist", async () => {
			const crawler = await mockCrawler(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					name: faker.company.name(),
					url: faker.internet.url(),
					crawlerId: crawler.id,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const publication = await mockEntity(databaseService);
			const result = await controller.update(publication.id, {
				crawlerId: publication.crawlerId,
				name: faker.company.name(),
				url: faker.internet.url(),
				description: faker.lorem.words(),
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if publication is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the publication if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the publication if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(publicationRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the publication if provided id is correct, delete it, and delete references from crawler", async () => {
			const crawler = await mockCrawler(databaseService);
			const publication = await mockPublication(databaseService, {
				crawlerId: crawler.id,
			});
			await expect(controller.delete(publication.id)).resolves.toMatchObject({
				id: publication.id,
			});
			const newCrawler = await findOneById<Crawler>(
				crawlerRepository,
				crawler.id,
			);
			expect(newCrawler.publications).toHaveLength(0);
		});
	});
});
