import { INestApplication } from "@nestjs/common";
import { Test, TestingModule } from "@nestjs/testing";
import { RabbitmqModule } from "../rabbitmq.module";
import { RabbitmqService } from "./rabbitmq.service";

describe("RabbitmqService", () => {
	let service: RabbitmqService;
	let app: INestApplication;

	beforeAll(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [RabbitmqModule],
		}).compile();

		service = module.get<RabbitmqService>(RabbitmqService);
		app = module.createNestApplication();
	});

	afterAll(async () => {
		await app.close();
	})

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
