import { faker } from "@faker-js/faker";
import { ConflictException, INestApplication, NotFoundException } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { splitArticleContent } from "../../articles/entities/article.entity";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import { DatabaseService } from "../../database/database.service";
import { expectControllerToNotDeleteById, expectControllerToNotDeleteByRandomId, expectControllerToNotFindAnyElements, expectControllerToNotFindById, expectControllerToNotFindRandomId, findOneById, getAll, mockArticle, mockTrainData } from "../../utils/test/testUtils";
import { ITrainDataRepository } from "../repositories/interfaces/train-data.repository.interface";
import { TrainDataRepository } from "../repositories/train-data.repository";
import { TrainDatasModule } from "../train-datas.module";
import { ITrainDataController } from "./train-data.controller.interface";
import { TrainDatasController } from "./train-datas.controller";

describe("TrainDatasController", () => {
	let controller: ITrainDataController;
	let databaseService: DatabaseService;
	let articleRepository: IArticlesRepository;
	let trainDataRepository: ITrainDataRepository;
	let app: INestApplication;
	const mockEntity = mockTrainData;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TrainDatasModule],
		}).compile();

		controller = module.get<ITrainDataController>(TrainDatasController);
		databaseService = module.get<DatabaseService>(DatabaseService);
		articleRepository = module.get<IArticlesRepository>(ArticlesRepository);
		trainDataRepository = module.get<ITrainDataRepository>(TrainDataRepository);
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
			const article = await mockArticle(databaseService);
			await expect(
				controller.create({
					articleId: article.id,
					paragraph: null,
					labels: {
						happy: 1
					},
				}),
			).rejects.toThrow(`"paragraph" must be a string`);
		});
		it("Should not create the train data if provided article doesn't exist", async () => {
			await expect(
				controller.create({
					articleId: faker.string.uuid(),
					paragraph: faker.lorem.paragraph(),
					labels: {
						happy: 1,
					},
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should not create the train data if provided paragraph doesn't exist in article's content", async () => {
			const article = await mockArticle(databaseService);
			await expect(
				controller.create({
					articleId: article.id,
					paragraph: faker.lorem.paragraph(),
					labels: {
						happy: 1
					},
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should create the train data if provided data is correct", async () => {
			const paragraph = faker.lorem.paragraph();
			const article = await mockArticle(databaseService, {
				content: paragraph,
			});
			await expect(
				controller.create({
					articleId: article.id,
					paragraph: splitArticleContent(paragraph)[0],
					labels: {
						happy: 1
					},
				}),
			).resolves.toMatchObject({
				paragraph: splitArticleContent(paragraph)[0],
			});
		});
		it("Should create the train data and update article's references", async () => {
			const paragraph = faker.lorem.paragraph();
			const article = await mockArticle(databaseService, {
				content: paragraph,
			});
			await controller.create({
				articleId: article.id,
				paragraph: splitArticleContent(paragraph)[0],
				labels: {
					happy: 1
				},
			});
			const newArticle = await findOneById(
				articleRepository,
				article.id,
			);
			expect(newArticle.trainingData).toHaveLength(1);
		});
	});
	describe("Find one", () => {
		it("Should throw an error if no id is provided", async () => {
			await expectControllerToNotFindById(controller, "");
		});
		it("Should throw an error if train data is not found", async () => {
			await expectControllerToNotFindRandomId(controller);
		});
		it("Shouldn't find the train data if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotFindRandomId(controller);
		});
		it("Should find the train data if provided id is correct", async () => {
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
			const trainData = await mockEntity(databaseService);
			await expect(
				controller.update(trainData.id, {
					paragraph: null,
					articleId: trainData.sourceArticle.id,
					labels: {
						happy: 1
					},
				}),
			).rejects.toThrow(`"paragraph" must be a string`);
		});
		it("Should throw an error if provided train data doesn't exist", async () => {
			const trainData = await mockEntity(databaseService);
			await expect(
				controller.update(faker.string.uuid(), {
					paragraph: trainData.sourceArticle.content[0],
					articleId: trainData.sourceArticle.id,
					labels: {
						happy: 1,
					},
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should not update the train data if provided article doesn't exist", async () => {
			const trainData = await mockTrainData(databaseService);
			await expect(
				controller.update(trainData.id, {
					articleId: faker.string.uuid(),
					paragraph: faker.lorem.paragraph(),
					labels: {
						happy: 1,
					},
				}),
			).rejects.toThrow(NotFoundException);
		});
		it("Should not update the train data if provided paragraph doesn't exist in article's content", async () => {
			const article = await mockArticle(databaseService);
			const trainData = await mockTrainData(databaseService);
			await expect(
				controller.update(trainData.id, {
					articleId: article.id,
					paragraph: faker.lorem.paragraph(),
					labels: {
						"happy": 1
					},
				}),
			).rejects.toThrow(ConflictException);
		});
		it("Should update if provided data is correct", async () => {
			const trainData = await mockEntity(databaseService);
			const result = await controller.update(trainData.id, {
				articleId: trainData.sourceArticle.id,
				paragraph: trainData.sourceArticle.content[0],
				labels: {
					happy: 1,
				}
			});
			expect(typeof result.id).toBe("string");
		});
	});
	describe("Delete", () => {
		it("Should throw an error if train data is not found", async () => {
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Shouldn't find the train data if provided id is wrong", async () => {
			await mockEntity(databaseService);
			await expectControllerToNotDeleteByRandomId(controller);
		});
		it("Should find the train data if provided id is correct and delete it", async () => {
			const { id } = await mockEntity(databaseService);
			const result = await controller.delete(id);
			expect(typeof result.id).toBe("string");
			expect(result.id).toEqual(id);
			expect(await getAll(trainDataRepository)).toHaveLength(0);
			await expectControllerToNotDeleteById(controller, id);
		});
		it("Should find the train data if provided id is correct, delete it, and delete reference from article", async () => {
			const trainData = await mockTrainData(databaseService);
			await expect(controller.delete(trainData.id)).resolves.toBeTruthy();
			const newArticle = await findOneById(
				articleRepository,
				trainData.sourceArticle.id,
			);
			expect(newArticle.trainingData).toHaveLength(0);
		});
	});
});
