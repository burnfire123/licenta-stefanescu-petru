import { Test, TestingModule } from "@nestjs/testing";
import { ContentFiltersController } from "./content-filters.controller";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockArticle, mockContentFilter, mockPublication } from "../../utils/test/testUtils";
import { ContentFiltersModule } from "../content-filters.module";
import { ContentFilterType } from "../entities/content-filter-type.entity";
import { ContentFilterMatchAction } from "../entities/content-filter-match-action.entity";
import { faker } from "@faker-js/faker";
import { Article, joinArticleContent } from "../../articles/entities/article.entity";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { INestApplication, NotFoundException } from "@nestjs/common";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";
import { ContentFilterRepository } from "../repositories/content-filter.repository";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { RejectedContentRepository } from "../../rejected-contents/repositories/rejected-content.repository";
import { RejectedContent } from "../../rejected-contents/entities/rejected-content.entity";
import { DatabaseService } from "../../database/database.service";

describe(ContentFiltersController.name, () => {
	let controller: ContentFiltersController;
	let databaseService: DatabaseService;
	let articleRepository: IArticlesRepository;
	let contentFilterRepository: IContentFilterRepository;
	let app: INestApplication;
	let rejectedContentRepository: IRejectedContentRepository;
	const mockEntity = mockContentFilter;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ContentFiltersModule]
		}).compile();

		controller = module.get<ContentFiltersController>(ContentFiltersController);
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

	describe("Create", () => {
		it("Should throw an error if provided data is invalid", async () => {
			await expect(
				controller.create({
					name: "filter",
					type: "aaa" as ContentFilterType, // Expect the unexpected from network data
					value: "bbb",
					matchAction: "ccc" as ContentFilterMatchAction,
				}),
			).rejects.toThrow();
		});
		it("Should create the content filter if provided data is correct", async () => {
			const result = await controller.create({
				name: "filter",
				type: ContentFilterType.exact,
				value: "content",
				matchAction: ContentFilterMatchAction.delete,
			});
			expect(
				result
			).toBeTruthy();
			expect(result.usageCounter).toEqual(0);
		});
		it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should add rejected contents for type exact", async () => {
			const article1 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to stay", "Content to remove"]),
				name: faker.lorem.word(),
				url: faker.internet.url(),
			});
			const article2 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to remove", "One content to stay"]),
				name: faker.lorem.word(),
				url: faker.internet.url(),
			});
			const result = await controller.create({
				name: "filter",
				type: ContentFilterType.exact,
				value: "Content to remove",
				matchAction: ContentFilterMatchAction.reject,
			});
			expect(result.rejectedContent).toHaveLength(2);
			expect(result.usageCounter).toEqual(2);
			expect(result.rejectedContent.find(rc => rc.articleId === article1.id)).not.toBeFalsy();
			expect(result.rejectedContent.find(rc => rc.articleId === article2.id)).not.toBeFalsy();
		});
		it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should add rejected contents for type regex", async () => {
			const publication = await mockPublication(databaseService);
			const article1 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to stay", "Content to remove 123"]),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const article2 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to 4444 remove", "One content to stay"]),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const result = await controller.create({
				name: "filter",
				type: ContentFilterType.regex,
				value: "[a-z] [0-9]{3,5}",
				matchAction: ContentFilterMatchAction.reject,
			});
			expect(result.rejectedContent).toHaveLength(2);
			expect(result.usageCounter).toEqual(2);
			expect([article1.id, article2.id]).toContain(result.rejectedContent[0].articleId);
			expect([article1.id, article2.id]).toContain(result.rejectedContent[1].articleId);
		});
		it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should delete contents for type exact", async () => {
			const publication = await mockPublication(databaseService);
			const article1 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to stay", "Content to remove"]),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const article2 = await mockArticle(databaseService, {
				content: joinArticleContent(["Content to remove", "One content to stay"]),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const result = await controller.create({
				name: "filter",
				type: ContentFilterType.exact,
				value: "Content to remove",
				matchAction: ContentFilterMatchAction.delete,
			});
			expect(result.rejectedContent).toHaveLength(0);
			const newArticle1 = await findOneById(
				articleRepository,
				article1.id,
			);
			const newArticle2 = await findOneById(
				articleRepository,
				article2.id,
			);
			expect(result.usageCounter).toEqual(2);
			expect(newArticle1.sentencesCount).toEqual(1);
			expect(newArticle1.rejectedContent).toHaveLength(0);
			expect(newArticle2.sentencesCount).toEqual(1);
			expect(newArticle2.rejectedContent).toHaveLength(0);
		});
		it("Should create the content filter if provided data is correct and if there are articles that match the filter, it should delete contents for type regex", async () => {
			const publication = await mockPublication(databaseService);
			const article1 = await mockArticle(databaseService, {
				content: ["Content to stay", "A!123 content to remove"].join(". "),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const article2 = await mockArticle(databaseService, {
				content: ["@!4444 content to remove", "One content to stay"].join(". "),
				name: "",
				url: "",
				publicationId: publication.id,
			});
			const result = await controller.create({
				name: "filter",
				type: ContentFilterType.regex,
				value: "^[^a-z]![0-9]+",
				matchAction: ContentFilterMatchAction.delete,
			});
			expect(result.rejectedContent).toHaveLength(0);
			const newArticle1 = await findOneById(
				articleRepository,
				article1.id,
			);
			const newArticle2 = await findOneById(
				articleRepository,
				article2.id,
			);
			expect(result.usageCounter).toEqual(2);
			expect(newArticle1.sentencesCount).toEqual(1);
			expect(newArticle1.rejectedContent).toHaveLength(0);
			expect(newArticle2.sentencesCount).toEqual(1);
			expect(newArticle2.rejectedContent).toHaveLength(0);
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if content filter is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the content filter if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the content filter if provided id is correct", async () => {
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
			const contentFilter = await mockEntity(databaseService);
			await expect(
				controller.update(contentFilter.id, {
					name: "",
					value: "",
					matchAction: "blabla" as ContentFilterMatchAction,
					type: "abc" as ContentFilterType,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided article doesn't exist", async () => {
			await expect(
				controller.update(faker.string.uuid(), {
					name: "Content filter",
					value: "Content to remove",
					matchAction: ContentFilterMatchAction.delete,
					type: ContentFilterType.exact,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const contentFilter = await mockEntity(databaseService);
			const result = await controller.update(contentFilter.id, {
				name: "Content filter",
				value: "Content to remove",
				matchAction: ContentFilterMatchAction.delete,
				type: ContentFilterType.exact,
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Apply filter", () => {
		it("Should throw an error if no ruleId is provided", async () => {
			await expect(
				controller.applyFilter({ ruleId: undefined }),
			).rejects.toThrow(`"ruleId" is required`);
		});
		it("Should apply a filter to all articles. Match action: delete, type: exact", async () => {
			const contentFilter = await mockEntity(databaseService, {
				matchAction: ContentFilterMatchAction.delete,
				type: ContentFilterType.exact,
				value: "Content to remove",
			});
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					content: ["Content 1", "content 2", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: ["Content 3", "Content to remove", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: [
						"Content to remove",
						"Sentence that represents an article content",
					].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
			]);
			await controller.applyFilter({ ruleId: contentFilter.id });
			const articles = await getAll(
				articleRepository,
			);
			const newContentFilter = await findOneById(contentFilterRepository, contentFilter.id);
			expect(newContentFilter.usageCounter).toEqual(4);
			expect(
				articles.find((a) => a.content.includes("Content to remove")),
			).toBeUndefined();
			expect(
				articles.find((a) => a.rejectedContent.length !== 0),
			).toBeUndefined();
		});
		it("Should apply a filter to all articles. Match action: delete, type: regex", async () => {
			const contentFilter = await mockEntity(databaseService, {
				matchAction: ContentFilterMatchAction.delete,
				type: ContentFilterType.regex,
				value: "^Content to",
			});
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					content: ["Content 1", "content 2", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: ["Content 3", "Content to remove", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: [
						"Content to remove",
						"Sentence that represents an article content",
					].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
			]);
			await controller.applyFilter({ ruleId: contentFilter.id });
			const articles = await getAll(
				articleRepository,
			);
			const newContentFilter = await findOneById(contentFilterRepository, contentFilter.id);
			expect(newContentFilter.usageCounter).toEqual(4);
			expect(
				articles.find((a) => a.content.some(content => content.startsWith("Content to"))),
			).toBeUndefined();
			expect(
				articles.find((a) => a.rejectedContent.length !== 0),
			).toBeUndefined();
		});
		it("Should apply a filter to all articles. Match action: reject, type: exact", async () => {
			const contentFilter = await mockEntity(databaseService, {
				matchAction: ContentFilterMatchAction.reject,
				type: ContentFilterType.exact,
				value: "Content to remove",
			});
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					content: ["Content 1", "content 2", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id
				}),
				mockArticle(databaseService, {
					content: ["Content 3", "Content to remove", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id
				}),
				mockArticle(databaseService, {
					content: [
						"Content to remove",
						"Sentence that represents an article content",
					].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
			]);
			await controller.applyFilter({ ruleId: contentFilter.id });
			const articles = await getAll(
				articleRepository,
			);
			const newContentFilter = await findOneById(contentFilterRepository, contentFilter.id);
			expect(newContentFilter.usageCounter).toEqual(4);
			expect(
				articles.find((a) => a.content.includes("Content to remove")),
			).toBeUndefined();
			expect(
				articles.find((a) => a.rejectedContent.length === 0),
			).toBeUndefined();
		});
		it("Should apply a filter to all articles. Match action: reject, type: regex", async () => {
			const contentFilter = await mockEntity(databaseService, {
				matchAction: ContentFilterMatchAction.reject,
				type: ContentFilterType.regex,
				value: "^Content to",
			});
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					content: ["Content 1", "content 2", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: ["Content 3", "Content to remove", "Content to remove"].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: [
						"Content to remove",
						"Sentence that represents an article content",
					].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
			]);
			await controller.applyFilter({ ruleId: contentFilter.id });
			const articles = await getAll(
				articleRepository,
			);
			const newContentFilter = await findOneById(contentFilterRepository, contentFilter.id);
			expect(newContentFilter.usageCounter).toEqual(4);
			expect(
				articles.find((a) => a.content.some(content => content.startsWith("Content to"))),
			).toBeUndefined();
			expect(
				articles.find((a) => a.rejectedContent.length === 0),
			).toBeUndefined();
		});
	});
	describe("Apply filters", () => {
		it("Should apply all filters to all articles", async () => {
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					content: "Content that should be rejected",
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: "Content that shouldn't be rejected",
					name: "",
					url: "",
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					content: [
						"Exact match content",
						"Exact match content that should be deleted",
					].join(". "),
					name: "",
					url: "",
					publicationId: publication.id,
				}),
			]);
			// Adding content filters without filtering mechanisms
			await Promise.all([
				mockEntity(databaseService, {
					matchAction: ContentFilterMatchAction.reject,
					type: ContentFilterType.regex,
					value: " should ",
				}),
				mockEntity(databaseService, {
					matchAction: ContentFilterMatchAction.reject,
					type: ContentFilterType.exact,
					value: "Exact match content",
				}),
				mockEntity(databaseService, {
					matchAction: ContentFilterMatchAction.delete,
					type: ContentFilterType.exact,
					value: "Exact match content that should be deleted",
				}),
			]);
			await controller.applyFilters();
			const articles = await getAll(
				articleRepository,
			);
			expect(
				articles.some((a) =>
					a.content.includes("Content that shouldn't be rejected"),
				),
			).toBe(true);
			await expect(
				getAll<RejectedContent>(
					rejectedContentRepository
				),
			).resolves.toHaveLength(2);
		});
	});
	describe("Delete", () => {
		it("Should throw an error if content filter is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the content filter if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the content filter if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(
				await getAll(contentFilterRepository),
			).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
	});
});
