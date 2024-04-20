import { Test, TestingModule } from "@nestjs/testing";
import { RejectedContentsController } from "./rejected-contents.controller";
import { RejectedContentsModule } from "../rejected-contents.module";

describe("RejectedContentsController", () => {
	let controller: RejectedContentsController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RejectedContentsModule],
		}).compile();

		controller = module.get<RejectedContentsController>(
			RejectedContentsController,
		);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
