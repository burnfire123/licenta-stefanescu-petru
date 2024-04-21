import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { RejectedContentsModule } from "../rejected-contents.module";
import { RejectedContentService } from "./rejected-contents.service";

describe("RejectedContentService", () => {
	let service: RejectedContentService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RejectedContentsModule],
		}).compile();

		service = module.get<RejectedContentService>(RejectedContentService);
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
