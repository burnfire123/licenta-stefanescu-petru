import { Test, TestingModule } from "@nestjs/testing";
import { TargetOccurrencesController } from "./target-occurrences.controller";
import { TargetOccurrencesModule } from "./target-occurrences.module";

describe("TargetOccurrencesController", () => {
	let controller: TargetOccurrencesController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetOccurrencesModule],
		}).compile();

		controller = module.get<TargetOccurrencesController>(
			TargetOccurrencesController,
		);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
