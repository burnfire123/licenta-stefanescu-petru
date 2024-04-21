import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { RolesModule } from "../roles.module";
import { RoleService } from "./roles.service";

describe("RoleService", () => {
	let service: RoleService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolesModule],
		}).compile();

		service = module.get<RoleService>(RoleService);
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
