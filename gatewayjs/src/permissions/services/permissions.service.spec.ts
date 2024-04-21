import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { PermissionsModule } from "../permissions.module";
import { PermissionsService } from "./permissions.service";

describe("PermissionsService", () => {
	let service: PermissionsService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [PermissionsModule],
		}).compile();

		service = module.get<PermissionsService>(PermissionsService);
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
