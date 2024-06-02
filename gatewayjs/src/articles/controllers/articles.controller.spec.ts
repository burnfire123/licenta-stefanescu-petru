import { faker } from "@faker-js/faker";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import {
	expectControllerToNotFindRandomId,
	expectControllerToNotDeleteById,
	expectControllerToNotDeleteByRandomId,
	findOneById,
	getAll,
	mockArticle,
	mockContentFilter,
	mockPublication,
	expectControllerToNotFindById,
	mockUser,
	mockTarget,
	mockTrainData,
} from "../../utils/test/testUtils";
import { ArticlesController } from "./articles.controller";
import { ArticlesModule } from "../articles.module";
import { ArticlesRepository } from "../repositories/article.repository";
import { Article } from "../entities/article.entity";
import { ContentFilterType } from "../../content-filters/entities/content-filter-type.entity";
import { ContentFilterMatchAction } from "../../content-filters/entities/content-filter-match-action.entity";
import { Publication } from "../../publications/entities/publication.entity";
import { PublicationRepository } from "../../publications/repositories/publication.repository";
import { DatabaseService } from "../../database/database.service";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";
import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { IContentFilterRepository } from "../../content-filters/repositories/interfaces/content-filter.repository.interface";
import { ContentFilterRepository } from "../../content-filters/repositories/content-filter.repository";

describe(ArticlesController.name, () => {
	let controller: ArticlesController;
	let databaseService: DatabaseService;
	let articleRepository: IArticlesRepository;
	let publicationRepository: IPublicationRepository;
	let contentFilterRepository: IContentFilterRepository;
	let app: INestApplication;
	const mockEntity = mockArticle;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ArticlesModule]
		}).compile();

		controller = module.get<ArticlesController>(ArticlesController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		articleRepository = module.get<IArticlesRepository>(ArticlesRepository);
		publicationRepository = module.get<IPublicationRepository>(PublicationRepository);
		contentFilterRepository = module.get<IContentFilterRepository>(ContentFilterRepository);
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
		it("Should throw an error if article has no content", async () => {
			const publication = await mockPublication(databaseService);
			await expect(
				controller.create({
					name: "Article",
					content: "",
					url: "http://url.com",
					publicationId: publication.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided publication doesn't exist", async () => {
			await expect(
				controller.create({
					name: "Article",
					content: faker.lorem.paragraph(),
					url: "http://url.com",
					publicationId: faker.string.uuid(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if publication's crawler is disabled", async () => {
			const user = await mockUser(databaseService);
			const publication = await mockPublication(databaseService, null, {
				active: false,
				type: faker.lorem.word(),
				currentUser: user,
			});
			await expect(
				controller.create({
					name: "Article",
					content: faker.lorem.paragraph(),
					url: faker.internet.url(),
					publicationId: publication.id,
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should throw an error if provided data is invalid", async () => {
			const publication = await mockPublication(databaseService);
			await expect(
				controller.create({
					publicationId: publication.id,
					name: faker.lorem.word(),
					content: faker.lorem.paragraph(),
					url: "",
				}),
			).rejects.toThrow();
		});
		it("Should create the article if all data is valid", async () => {
			const publication = await mockPublication(databaseService);
			const result = await controller.create({
				publicationId: publication.id,
				name: "Article",
				content: faker.lorem.paragraph(),
				url: "http://www.url.com/",
			});
			expect(typeof result.id).toEqual("string");
			expect(result.name).toEqual("Article");
			const all = await getAll(articleRepository);
			expect(all.length).toEqual(1);
		});
		it("Should create the article if all data is valid, and it should apply content filter rules on its content for delete action", async () => {
			const contentFilter = await mockContentFilter(databaseService, {
				value: "Content that will be removed",
				type: ContentFilterType.exact,
				matchAction: ContentFilterMatchAction.delete
			});
			const publication = await mockPublication(databaseService);
			const result = await controller.create({
				publicationId: publication.id,
				name: faker.lorem.word(),
				content: `${faker.lorem.sentence()} Content that will be removed. ${faker.lorem.sentence()}`,
				url: faker.internet.url(),
			});
			expect(result.sentencesCount).toEqual(2);
			const newContentFilter = await findOneById(contentFilterRepository, contentFilter.id);
			expect(newContentFilter.usageCounter).toEqual(1);
		});
		it("Should create the article if all data is valid, it should add a reference to publication, and it should apply content filter rules on its content for reject action", async () => {
			await mockContentFilter(databaseService, {
				value: "Content that will be removed",
				matchAction: ContentFilterMatchAction.reject,
				type: ContentFilterType.exact
			});
			const publication = await mockPublication(databaseService);
			const result = await controller.create({
				publicationId: publication.id,
				name: "Article",
				content: `Content that will remain. Content that will be removed. Content that should remain.`,
				url: "http://url.com",
			});
			expect(result.sentencesCount).toEqual(2);
			expect(result.rejectedContent).toHaveLength(1);
			expect(result.Publication.id).toBe(publication.id);
			const newPublication = await findOneById<Publication>(
				publicationRepository,
				publication.id,
			);
			expect(newPublication.articles).toHaveLength(1);
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if article is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the article if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the article if provided id is correct", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.findById(id);
			expect(typeof result.id).toBe("string");
			expect(typeof result.content).not.toBe("string");
			expect(typeof result.sentencesCount).toBe("number");
			expect(result.id).toEqual(id);
		});
	});
	describe("Get all", () => {
		it("Should not find any elements at first", async () => {
			await expect(controller.getAll()).resolves.toHaveLength(0);
		});
		it("Should find one element if it is inserted", async () => {
			await mockEntity(databaseService);
			const results = await controller.getAll();
			const element = results[0];
			expect(typeof element.content).not.toBe("string");
			expect(typeof (element as any).sentencesCount).toBe("number");
			expect(results).toHaveLength(1);
		});
		it("Should not find an element if it is deleted", async () => {
			await expect(controller.getAll()).resolves.toHaveLength(0);
		});
	});
	describe("Update", () => {
		it("Should throw an error if article has no content", async () => {
			const article = await mockEntity(databaseService);
			await expect(
				controller.update(article.id, {
					name: faker.lorem.paragraph(),
					content: "",
					url: faker.internet.url(),
					publicationId: article.Publication.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided publication doesn't exist", async () => {
			const article = await mockEntity(databaseService);
			await expect(
				controller.update(article.id, {
					name: faker.lorem.paragraph(),
					content: faker.lorem.paragraph(),
					url: faker.internet.url(),
					publicationId: faker.string.uuid(),
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided crawler is disabled", async () => {
			const user = await mockUser(databaseService);
			const article = await mockEntity(databaseService, null, null, {
				active: false,
				type: faker.lorem.word(),
				currentUser: user,
			});
			await expect(
				controller.update(article.id, {
					name: faker.lorem.word(),
					content: "",
					url: faker.internet.url(),
					publicationId: article.Publication.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided data is invalid", async () => {
			const article = await mockEntity(databaseService);
			await expect(
				controller.update(article.id, {
					name: null,
					content: faker.lorem.paragraph(),
					url: faker.internet.url(),
					publicationId: article.Publication.id,
				}),
			).rejects.toThrow();
		});
		it("Should throw an error if provided article doesn't exist", async () => {
			const publication = await mockPublication(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					name: "Article",
					content: faker.lorem.sentence(),
					url: "http://url.com",
					publicationId: publication.id,
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should update if provided data is correct", async () => {
			const article = await mockEntity(databaseService);
			await expect(
				controller.update(article.id, {
					name: "New publication",
					url: "http://url.com",
					content: faker.lorem.sentence(),
					publicationId: article.Publication.id,
				}),
			).resolves.toBeTruthy();
		});
		it("Should update the article if all data is valid, and it should apply content filter rules on its content for delete action", async () => {
			await mockContentFilter(databaseService, {
				value: "Content that will be removed",
				type: ContentFilterType.exact,
				matchAction: ContentFilterMatchAction.delete
			});
			const article = await mockArticle(databaseService);
			const result = await controller.update(article.id, {
				publicationId: article.Publication.id,
				name: "Article",
				content: `${faker.lorem.sentence()} Content that will be removed. ${faker.lorem.sentence()}`,
				url: faker.internet.url(),
			});
			expect(result.sentencesCount).toEqual(2);
		});
		it("Should update the article if all data is valid, and it should apply content filter rules on its content for reject action", async () => {
			await mockContentFilter(databaseService, {
				value: "Content that will be removed",
				matchAction: ContentFilterMatchAction.reject,
				type: ContentFilterType.exact
			});
			const article = await mockArticle(databaseService);
			const result = await controller.update(article.id, {
				publicationId: article.Publication.id,
				name: "Article",
				content: `${faker.lorem.sentence()} Content that will be removed. ${faker.lorem.sentence()}`,
				url: faker.internet.url(),
			});
			expect(result.sentencesCount).toEqual(2);
			expect(result.rejectedContent).toHaveLength(1);
		});
	});
	describe("Delete", () => {
		it("Should throw an error if article is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the article if provided id is wrong", async () => {
			await mockArticle(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the article if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(
				await getAll<Article & { sentencesCount: number }>(articleRepository),
			).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the article if provided id is correct and delete it, and its reference from publication", async () => {
			const article = await mockEntity(databaseService);
			await expect(controller.delete(article.id)).resolves.toBeTruthy();
			const newPublication = await findOneById<Publication>(
				publicationRepository,
				article.Publication.id,
			);
			expect(newPublication.articles).toHaveLength(0);
		});
	});
	describe("Search content", () => {
		it("Should throw an error if provided publication is not found", async () => {
			const target = await mockTarget(databaseService);
			expect(controller.searchContent({
				publicationId: faker.string.uuid(),
				targetId: target.id,
			})).rejects.toThrow(NotFoundException);
		});
		it("Should throw an error if provided target is not found", async () => {
			const publication = await mockPublication(databaseService);
			expect(controller.searchContent({
				publicationId: publication.id,
				targetId: faker.string.uuid(),
			})).rejects.toThrow(NotFoundException);
		});
		it("Should not throw an error if no target or publication ids are provided", async () => {
			await mockArticle(databaseService);
			expect(controller.searchContent({
			})).resolves.toHaveLength(1);
		});
		it("Should treat empty string publicationId and targetId as missing", async () => {
			await Promise.all(Array(5).fill(undefined).map(() => mockArticle(databaseService)));
			expect(controller.searchContent({})).resolves.toHaveLength(5);
			expect(controller.searchContent({
				publicationId: "",
				targetId: ""
			})).resolves.toHaveLength(5);
		});
		it("Should return no articles if no articles are present", async () => {
			expect(controller.searchContent({})).resolves.toHaveLength(0);
		});
		it("Should return no articles if requested target's name is not present", async () => {
			const target = await mockTarget(databaseService, {
				name: faker.person.fullName(),
				type: "politician"
			});
			const article = await mockArticle(databaseService, {
				content: faker.lorem.paragraph(),
			})
			expect(controller.searchContent({
				targetId: target.id
			})).resolves.toHaveLength(0);
		});
		it("Should return no articles if any of the requested target's aliases are found", async () => {
			const target = await mockTarget(databaseService, {
				name: faker.person.fullName(),
				type: "politician"
			});
			await mockArticle(databaseService, {
				content: faker.lorem.paragraph(),
			})
			expect(controller.searchContent({
				targetId: target.id
			})).resolves.toHaveLength(0);
		});
		it("Should return no articles if no requested keyword is present", async () => {
			await mockArticle(databaseService);
			await mockArticle(databaseService);
			expect(controller.searchContent({
				searchCriteria: "parliament building",
			})).resolves.toHaveLength(0);
		});
		it("Should return no articles if the associated training data count for an article is less than the requested one", async () => {
			const article = await mockArticle(databaseService);
			await Promise.all([
				mockTrainData(databaseService, {
					articleId: article.id,
					labels: {
						happy: 1,
					},
					paragraph: article.content[0],
				}),
			]);
			expect(controller.searchContent({
				minimumNumberOfTrainingData: 3
			})).resolves.toHaveLength(0);
		});
		it("Should return the articles that match the publication", async () => {
			const publication = await mockPublication(databaseService);
			await Promise.all([
				mockArticle(databaseService, {
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					publicationId: publication.id,
				}),
				mockArticle(databaseService, {
					publicationId: publication.id,
				}),
			]);
			expect(controller.searchContent({
				publicationId: publication.id,
			})).resolves.toHaveLength(3);
		});
		it("Should return the articles that match the target name", async () => {
			const target = await mockTarget(databaseService);
			await mockArticle(databaseService, {
				content: `This sentence includes ${target.name} name.`
			});
			await mockArticle(databaseService);
			expect(controller.searchContent({
				targetId: target.id,
			})).resolves.toHaveLength(1);
		});
		it("Should return the articles that match the target aliases", async () => {
			const target = await mockTarget(databaseService, {
				name: faker.person.fullName(),
				type: "politician",
				aliases: [faker.internet.userName(), faker.internet.userName()]
			});
			await mockArticle(databaseService);
			await mockArticle(databaseService, {
				content: `This sentence talks about ${target.aliases[0]}.`
			});
			await mockArticle(databaseService);
			expect(controller.searchContent({
				targetId: target.id,
			})).resolves.toHaveLength(1);
		});
		it("Should return the articles that match the search criteria", async () => {
			const word = faker.lorem.word();
			await mockArticle(databaseService);
			await mockArticle(databaseService, {
				content: `Sentence that includes the word ${word} that is looked for. ${faker.lorem.paragraph()}`,
			});
			await mockArticle(databaseService, {
				content: `${faker.lorem.paragraph()}. Sentence that also includes the word ${word}, that is looked for. ${faker.lorem.paragraph()}`,
			});
			expect(controller.searchContent({
				searchCriteria: word,
			})).resolves.toHaveLength(2);
		});
		it("Should return the articles that have the number of training data requested", async () => {
			const article = await mockArticle(databaseService);
			const articleWithTrainingData = await mockArticle(databaseService);
			await Promise.all([
				mockTrainData(databaseService, {
					articleId: articleWithTrainingData.id,
					paragraph: faker.lorem.paragraph(),
					labels: {
						happy: 1
					}
				}),
				mockTrainData(databaseService, {
					articleId: articleWithTrainingData.id,
					paragraph: faker.lorem.paragraph(),
					labels: {
						happy: 1,
						sad: 0,
					},
				}),
			]);
			expect(controller.searchContent({
				minimumNumberOfTrainingData: 1,
			})).resolves.toHaveLength(1);
		});
	})
});
