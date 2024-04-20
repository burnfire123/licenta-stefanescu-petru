import { Test, TestingModule } from "@nestjs/testing";
import { ArticlesModule } from "../articles.module";
import { ArticlesService } from "./articles.service";

describe("ArticlesService", () => {
	let service: ArticlesService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [ArticlesModule],
		}).compile();

		service = module.get<ArticlesService>(ArticlesService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
