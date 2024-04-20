import { Test, TestingModule } from "@nestjs/testing";
import { ContentFiltersModule } from "../content-filters.module";
import { ContentFiltersService } from "./content-filters.service";

describe("ContentFiltersService", () => {
	let service: ContentFiltersService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ContentFiltersModule],
		}).compile();

		service = module.get<ContentFiltersService>(ContentFiltersService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
