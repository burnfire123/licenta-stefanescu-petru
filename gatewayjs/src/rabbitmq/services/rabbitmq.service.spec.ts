import { Test, TestingModule } from "@nestjs/testing";
import { ConfigurationModule } from "../../configuration/configuration.module";
import { rmqProvider } from "../rmqprovider";
import { RabbitmqService } from "./rabbitmq.service";

describe("RabbitmqService", () => {
	let service: RabbitmqService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [RabbitmqService, rmqProvider],
			imports: [ConfigurationModule]
		}).compile();

		service = module.get<RabbitmqService>(RabbitmqService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
