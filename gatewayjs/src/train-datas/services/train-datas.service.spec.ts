import { Test, TestingModule } from "@nestjs/testing";
import { TrainDatasModule } from "../train-datas.module";
import { TrainDataService } from "./train-datas.service";

describe("TrainDataService", () => {
	let service: TrainDataService;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			imports: [TrainDatasModule],
		}).compile();

		service = module.get<TrainDataService>(TrainDataService);
	});

	it("should be defined", () => {
		expect(service).toBeDefined();
	});
});
