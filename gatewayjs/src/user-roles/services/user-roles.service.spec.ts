import { Test, TestingModule } from "@nestjs/testing";
import { UserRolesModule } from "../user-roles.module";
import { UserRolesService } from "./user-roles.service";

describe("UserRolesService", () => {
	let service: UserRolesService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UserRolesModule],
		}).compile();

		service = module.get<UserRolesService>(UserRolesService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
