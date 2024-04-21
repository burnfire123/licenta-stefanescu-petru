import { Test, TestingModule } from "@nestjs/testing";
import { RejectedContentsController } from "./rejected-contents.controller";
import { RejectedContentsModule } from "../rejected-contents.module";
import { DatabaseService } from "../../database/database.service";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockArticle, mockRejectedContent } from "../../utils/test/testUtils";
import { Article } from "../../articles/entities/article.entity";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { faker } from "@faker-js/faker";
import { ContentFilter } from "../../content-filters/entities/content-filter.entity";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { IRejectedContentRepository } from "../repositories/interfaces/rejected-content.repository.interface";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { ContentFilterRepository } from "../../content-filters/repositories/content-filter.repository";
import { RejectedContentRepository } from "../repositories/rejected-content.repository";

describe("RejectedContentsController", () => {
	let controller: RejectedContentsController;
	let databaseService: DatabaseService;
	let contentFilterRepository: IContentFilterRepository;
	let articleRepository: IArticlesRepository;
	let app: INestApplication;
	let rejectedContentRepository: IRejectedContentRepository;
	const mockEntity = mockRejectedContent;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RejectedContentsModule],
		}).compile();

		controller = module.get<RejectedContentsController>(
			RejectedContentsController,
		);
		databaseService = module.get<DatabaseService>(DatabaseService);
		articleRepository = module.get<IArticlesRepository>(ArticlesRepository);
		contentFilterRepository = module.get<IContentFilterRepository>(ContentFilterRepository);
		rejectedContentRepository = module.get<IRejectedContentRepository>(RejectedContentRepository);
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

	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if rejected content is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the rejected content if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the rejected content if provided id is correct", async () => {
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
	describe("Delete", () => {
		it("Should throw an error if rejected content is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the rejected content if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the rejected content if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(
				await getAll(rejectedContentRepository),
			).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the rejected content if provided id is correct, delete it, and delete references from crawler", async () => {
			const rejectedContent = await mockEntity(databaseService);
			await expect(
				controller.delete(rejectedContent.id),
			).resolves.toMatchObject({
				id: rejectedContent.id,
			});
			const newArticle = await findOneById<Article>(
				articleRepository,
				rejectedContent.articleId,
			);
			expect(newArticle.rejectedContent).toHaveLength(0);
		});
	});
	describe("Revert rejected content", () => {
		it("Should throw an error if no id is provided", async () => {
			await expect(
				controller.revertRejectedContent(faker.string.uuid()),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided id doesn't exist", async () => {
			await mockRejectedContent(databaseService);
			await expect(
				controller.revertRejectedContent(faker.string.uuid()),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if rejected content's article doesn't exist", async () => {
			const article = await mockArticle(databaseService);
			const rejectedContent = await mockRejectedContent(databaseService, {
				articleId: article.id,
			});
			await articleRepository.delete(article.id);
			await expect(
				controller.revertRejectedContent(rejectedContent.id),
			).rejects.toThrow(NotFoundException);
		});
		it("Should delete the rejected content, the article should have the new content and no rejected content assigned, and the content filter shouldn't have the deleted rejected content", async () => {
			const content = faker.lorem.sentence();
			const rejectedContent = await mockRejectedContent(databaseService, {
				content,
			});
			await expect(
				controller.revertRejectedContent(rejectedContent.id),
			).resolves.toBeTruthy();
			const newArticle = await findOneById<Article>(
				articleRepository,
				rejectedContent.articleId,
			);
			expect(newArticle.rejectedContent).toHaveLength(0);
			expect(newArticle.content).toHaveLength(2);
			expect(newArticle.content.some((c) => c === content)).toBe(true);
			const newContentFilter = await findOneById<ContentFilter>(
				contentFilterRepository,
				rejectedContent.contentFilterId,
			);
			expect(newContentFilter.rejectedContent).toHaveLength(0);
		});
	});
});
