import { Test, TestingModule } from "@nestjs/testing";
import { PublicationsController } from "./publications.controller";
import { PublicationsModule } from "../publications.module";

describe("PublicationsController", () => {
	let controller: PublicationsController;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [PublicationsModule],
		}).compile();

		controller = module.get<PublicationsController>(PublicationsController);
	});

	it("should be defined", () => {
		expect(controller).toBeDefined();
	});
});
