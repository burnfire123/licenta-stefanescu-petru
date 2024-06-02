import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../database/database.service";
import { TargetOccurrencesController } from "./target-occurrences.controller";
import { TargetOccurrencesModule } from "./target-occurrences.module";

describe("TargetOccurrencesController", () => {
	let controller: TargetOccurrencesController;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetOccurrencesModule],
		}).compile();

		controller = module.get<TargetOccurrencesController>(
			TargetOccurrencesController,
		);
		databaseService = module.get<DatabaseService>(DatabaseService);
		app = module.createNestApplication();
	});

	afterAll(async () => {
		await databaseService.$disconnect();
		await app.close();
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
