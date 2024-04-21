import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../database/database.service";
import { TargetOccurrencesModule } from "./target-occurrences.module";
import { TargetOccurrencesService } from "./target-occurrences.service";

describe("TargetOccurrencesService", () => {
	let service: TargetOccurrencesService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetOccurrencesModule],
		}).compile();

		service = module.get<TargetOccurrencesService>(TargetOccurrencesService);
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
