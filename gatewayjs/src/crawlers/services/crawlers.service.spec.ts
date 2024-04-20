import { Test, TestingModule } from "@nestjs/testing";
import { CrawlersModule } from "../crawlers.module";
import { CrawlersService } from "./crawlers.service";

describe("CrawlersService", () => {
	let service: CrawlersService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [CrawlersModule],
		}).compile();

		service = module.get<CrawlersService>(CrawlersService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
