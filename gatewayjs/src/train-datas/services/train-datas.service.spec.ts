import { Test, TestingModule } from "@nestjs/testing";
import { TrainDatasService } from "./train-datas.service";

describe("TrainDatasService", () => {
  let service: TrainDatasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrainDatasService],
    }).compile();

    service = module.get<TrainDatasService>(TrainDatasService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });
});
