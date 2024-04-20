import { Test, TestingModule } from "@nestjs/testing";
import { RolesModule } from "../roles.module";
import { RoleService } from "./roles.service";

describe("RoleService", () => {
	let service: RoleService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RolesModule],
		}).compile();

		service = module.get<RoleService>(RoleService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
