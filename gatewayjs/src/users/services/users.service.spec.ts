import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { DatabaseService } from "../../database/database.service";
import { UsersModule } from "../users.module";
import { UsersService } from "./users.service";

describe("UsersService", () => {
	let service: UsersService;
	let databaseService: DatabaseService;
	let app: INestApplication;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UsersModule],
		}).compile();

		service = module.get<UsersService>(UsersService);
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
