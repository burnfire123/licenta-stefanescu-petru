import { Test, TestingModule } from "@nestjs/testing";
import { UserRolesController } from "./user-roles.controller";
import { UserRolesModule } from "../user-roles.module";
import { DatabaseService } from "../../database/database.service";
import { INestApplication } from "@nestjs/common";

describe("UserRolesController", () => {
	let controller: UserRolesController;
	let databaseService: DatabaseService;
	let app: INestApplication;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UserRolesModule],
		}).compile();

		controller = module.get<UserRolesController>(UserRolesController);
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
