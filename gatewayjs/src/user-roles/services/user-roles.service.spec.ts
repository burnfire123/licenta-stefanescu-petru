import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { UserRolesModule } from "../user-roles.module";
import { UserRolesService } from "./user-roles.service";

describe("UserRolesService", () => {
	let service: UserRolesService;
	let databaseService: DatabaseService;
	let app: INestApplication;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UserRolesModule],
		}).compile();

		service = module.get<UserRolesService>(UserRolesService);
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
