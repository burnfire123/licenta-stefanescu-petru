import { Test, TestingModule } from "@nestjs/testing";
import { Crawler } from "../entities/crawler.entity";
import { CrawlersController } from "./crawlers.controller";
import { Connection } from "mongoose";
import { cleanCollections, expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, getAll, mockCrawler, mockPublication, mockUser } from "../../utils/test/testUtils";
import { CrawlersModule } from "../crawlers.module";
import { getConnectionToken } from "@nestjs/mongoose";
import { ConflictException, NotFoundException } from "@nestjs/common";
import { UserStatus } from "../../users/entities/user-status.entity";
import { faker } from "@faker-js/faker";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { CrawlerRepository } from "../repositories/crawler.repository";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "../../publications/repositories/publication.repository";
import { Publication } from "../../publications/entities/publication.entity";

describe(Crawler.name, () => {
	let controller: CrawlersController;
	let connection: Connection;
	let crawlerRepository: ICrawlerRepository;
	let publicationRepository: IPublicationRepository;
	const mockEntity = mockCrawler;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [CrawlersModule]
		}).compile();

		controller = module.get<CrawlersController>(CrawlersController);
		connection = module.get<Connection>(getConnectionToken());
		crawlerRepository = new CrawlerRepository(connection.models[Crawler.name]);
		publicationRepository = new PublicationRepository(connection.models[Publication.name]);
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
				controller.create({
					type: "aaa",
					active: false,
					currentUser: null,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Shouldn't create the crawler if provided currentUser isn't active", async () => {
			const user = await mockUser(connection);
			await expect(
				controller.create({
					type: "aaa",
					active: false,
					currentUser: user,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should create the crawler if provided data is correct", async () => {
			const user = await mockUser(connection);
			const result = await controller.create({
				type: "aaa",
				active: false,
				currentUser: user,
			});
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
				controller.update(crawler.id, {
					type: faker.number.float() as unknown as string,
					active: null,
					currentUser: null,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided crawler doesn't exist", async () => {
			const user = await mockUser(connection);
			await expect(
				controller.update(faker.database.mongodbObjectId(), {
					type: "aaa",
					active: false,
					currentUser: user,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if currentUser is disabled", async () => {
			const crawler = await mockEntity(connection, null, {
				status: UserStatus.disabled,
			});
			await expect(
				controller.update(crawler.id, {
					...crawler,
					currentUser: crawler.user,
				}),
			).rejects.toThrow();
		});
		it("Should update if provided data is correct", async () => {
			const crawler = await mockEntity(connection);
			const result = await controller.update(crawler.id, {
				...crawler,
				type: crawler.type!,
				currentUser: crawler.user,
			});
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
			expect(await getAll(crawlerRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the crawler if provided id is correct and delete it and delete crawler from its publications and from its user", async () => {
			const crawler = await mockEntity(connection);
			await Promise.all([
				mockPublication(connection, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(connection, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(connection, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
				mockPublication(connection, {
					crawlerId: crawler.id,
					url: faker.internet.url(),
					name: faker.lorem.word(),
				}),
			]);
			let publications = await getAll<Publication>(publicationRepository);
			expect(
				publications.some(
					(p) => p.crawler.id !== crawler.id,
				),
			).toBe(false);
			await expect(controller.delete(crawler.id)).resolves.toBeTruthy();
			publications = await getAll(publicationRepository);
			expect(publications.some((p) => p.crawler !== null)).toBe(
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
