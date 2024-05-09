import { Test, TestingModule } from "@nestjs/testing";
import { CrawlersController } from "./crawlers.controller";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, getAll, mockCrawler, mockPublication, mockUser } from "../../utils/test/testUtils";
import { CrawlersModule } from "../crawlers.module";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { UserStatus } from "../../users/entities/user-status.entity";
import { faker } from "@faker-js/faker";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { CrawlerRepository } from "../repositories/crawler.repository";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "../../publications/repositories/publication.repository";
import { Publication } from "../../publications/entities/publication.entity";
import { ICrawlerController } from "./crawler.controller.interface";
import { DatabaseService } from "../../database/database.service";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";

describe(CrawlersController.name, () => {
	let controller: ICrawlerController;
	let crawlerRepository: ICrawlerRepository;
	let publicationRepository: IPublicationRepository;
	let userRepository: IUserRepository;
	let app: INestApplication;
	let databaseService: DatabaseService;
	const mockEntity = mockCrawler;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [CrawlersModule]
		}).compile();

		controller = module.get<CrawlersController>(CrawlersController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		crawlerRepository = new CrawlerRepository(databaseService);
		publicationRepository = new PublicationRepository(databaseService);
		userRepository = new UserRepository(databaseService);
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
		it("Should throw an error if provided data is invalid", async () => {
			await expect(
				controller.create({
					type: "aaa",
					active: false,
					currentUser: null,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Shouldn't create the crawler if provided currentUser isn't active", async () => {
			const user = await mockUser(databaseService, {
				status: UserStatus.disabled
			});
			await expect(
				controller.create({
					type: "aaa",
					active: false,
					currentUser: user,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should create the crawler if provided data is correct", async () => {
			const user = await mockUser(databaseService);
			const result = await controller.create({
				type: "aaa",
				active: false,
				currentUser: user,
			});
			expect(result).toMatchObject({
				type: "aaa",
				active: false,
			});
			expect(result.User.id).toEqual(user.id);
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
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the crawler if provided id is correct", async () => {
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
			const crawler = await mockEntity(databaseService);
			await expect(
				controller.update(crawler.id, {
					type: faker.number.float() as unknown as string,
					active: null,
					currentUser: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided crawler doesn't exist", async () => {
			const user = await mockUser(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					type: "aaa",
					active: false,
					currentUser: user,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if currentUser is disabled", async () => {
			const crawler = await mockEntity(databaseService, null, {
				status: UserStatus.disabled,
			});
			await expect(
				controller.update(crawler.id, {
					currentUser: crawler.User,
				}),
			).rejects.toThrow();
		});
		it("Should update if provided data is correct", async () => {
			const crawler = await mockEntity(databaseService);
			const result = await controller.update(crawler.id, {
				type: crawler.type!,
				currentUser: crawler.User,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if crawler is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the crawler if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the crawler if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(crawlerRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the crawler if provided id is correct and delete it and delete crawler from its publications and from its user", async () => {
			const crawler = await mockEntity(databaseService);
			await Promise.all([
				mockPublication(databaseService, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(databaseService, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(databaseService, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(databaseService, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
			]);
			let publications = await getAll<Publication>(publicationRepository);
			expect(
				publications.some(
					(p) => p.Crawler.id !== crawler.id,
				),
			).toBe(false);
			await expect(controller.delete(crawler.id)).resolves.toBeTruthy();
			publications = await getAll(publicationRepository);
			expect(publications.some((p) => p.Crawler !== null)).toBe(
				false,
			);
		});
	});
	describe("Update crawler status", () => {
		describe("Activate crawler", () => {
			it("Should throw an error if crawler isn't found", async () => {
				await expect(
					controller.activateCrawler(faker.string.uuid()),
				).rejects.toThrow(NotFoundException);
			});
			it("Should set active to true for a deactivated crawler", async () => {
				const crawler = await mockCrawler(databaseService, {
					active: false,
					type: ""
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
					controller.deactivateCrawler(faker.string.uuid()),
				).rejects.toThrow(NotFoundException);
			});
			it("Should set active to false for an activated crawler", async () => {
				const crawler = await mockCrawler(databaseService);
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
