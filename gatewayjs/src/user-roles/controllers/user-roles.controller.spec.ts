import { Test, TestingModule } from "@nestjs/testing";
import { UserRolesController } from "./user-roles.controller";
import { UserRolesModule } from "../user-roles.module";

describe("UserRolesController", () => {
	let controller: UserRolesController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [UserRolesModule],
		}).compile();

		controller = module.get<UserRolesController>(UserRolesController);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
