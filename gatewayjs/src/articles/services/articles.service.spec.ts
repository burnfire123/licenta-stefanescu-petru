import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { ArticlesModule } from "../articles.module";
import { ArticlesService } from "./articles.service";

describe("ArticlesService", () => {
	let service: ArticlesService;
	let databaseService: DatabaseService;
	let app: INestApplication;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ArticlesModule],
		}).compile();

		service = module.get<ArticlesService>(ArticlesService);
		databaseService = module.get<DatabaseService>(DatabaseService);
		app = module.createNestApplication();
	});

	afterAll(async () => {
		await databaseService.$disconnect();
		await app.close();
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
