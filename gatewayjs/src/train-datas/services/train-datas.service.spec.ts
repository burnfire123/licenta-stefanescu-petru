import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { TrainDatasModule } from "../train-datas.module";
import { TrainDataService } from "./train-datas.service";

describe("TrainDataService", () => {
	let service: TrainDataService;
	let databaseService: DatabaseService;
	let app: INestApplication;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TrainDatasModule],
		}).compile();

		service = module.get<TrainDataService>(TrainDataService);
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
