import { Test, TestingModule } from "@nestjs/testing";
import { TargetsModule } from "../targets.module";
import { TargetService } from "./targets.service";

describe("TargetService", () => {
	let service: TargetService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetsModule],
		}).compile();

		service = module.get<TargetService>(TargetService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
