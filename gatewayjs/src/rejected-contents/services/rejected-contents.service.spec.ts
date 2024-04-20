import { Test, TestingModule } from "@nestjs/testing";
import { RejectedContentsModule } from "../rejected-contents.module";
import { RejectedContentService } from "./rejected-contents.service";

describe("RejectedContentService", () => {
	let service: RejectedContentService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RejectedContentsModule],
		}).compile();

		service = module.get<RejectedContentService>(RejectedContentService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
