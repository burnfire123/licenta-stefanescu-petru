import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { RolePermissionsModule } from "../role-permissions.module";
import { RolePermissionService } from "./role-permission.service";

describe("RolePermissionService", () => {
	let service: RolePermissionService;
	let app: INestApplication;
	let databaseService: DatabaseService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolePermissionsModule],
		}).compile();

		service = module.get<RolePermissionService>(RolePermissionService);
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
