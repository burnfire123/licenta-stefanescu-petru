import { Test, TestingModule } from "@nestjs/testing";
import { RolePermissionsModule } from "../role-permissions.module";
import { RolePermissionService } from "../services/role-permission.service";
import { RolePermissionController } from "./role-permissions.controller";

describe("RolePermissionsController", () => {
	let controller: RolePermissionController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolePermissionsModule],
		}).compile();

		controller = module.get<RolePermissionController>(
			RolePermissionController,
		);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
