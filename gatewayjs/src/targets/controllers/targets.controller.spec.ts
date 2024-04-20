import { Test, TestingModule } from "@nestjs/testing";
import { TargetsController } from "./targets.controller";
import { TargetService } from "../services/targets.service";
import { TargetsModule } from "../targets.module";

describe("TargetsController", () => {
	let controller: TargetsController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetsModule],
		}).compile();

		controller = module.get<TargetsController>(TargetsController);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
