import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { ContentFiltersModule } from "../content-filters.module";
import { ContentFiltersService } from "./content-filters.service";

describe("ContentFiltersService", () => {
	let service: ContentFiltersService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ContentFiltersModule],
		}).compile();

		service = module.get<ContentFiltersService>(ContentFiltersService);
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
