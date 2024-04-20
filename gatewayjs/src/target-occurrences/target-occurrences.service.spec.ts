import { Test, TestingModule } from "@nestjs/testing";
import { TargetOccurrencesModule } from "./target-occurrences.module";
import { TargetOccurrencesService } from "./target-occurrences.service";

describe("TargetOccurrencesService", () => {
	let service: TargetOccurrencesService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TargetOccurrencesModule],
		}).compile();

		service = module.get<TargetOccurrencesService>(TargetOccurrencesService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
