import { Test, TestingModule } from "@nestjs/testing";
import { PublicationsModule } from "../publications.module";
import { PublicationService } from "./publications.service";

describe("PublicationService", () => {
	let service: PublicationService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [PublicationsModule],
		}).compile();

		service = module.get<PublicationService>(PublicationService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
