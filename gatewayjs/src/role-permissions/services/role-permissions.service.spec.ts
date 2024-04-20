import { Test, TestingModule } from "@nestjs/testing";
import { RolePermissionsModule } from "../role-permissions.module";
import { RolePermissionService } from "./role-permission.service";

describe("RolePermissionService", () => {
	let service: RolePermissionService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolePermissionsModule],
		}).compile();

		service = module.get<RolePermissionService>(RolePermissionService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
