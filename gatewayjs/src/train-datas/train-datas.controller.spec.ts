import { Test, TestingModule } from "@nestjs/testing";
import { TrainDatasController } from "./train-datas.controller";
import { TrainDatasService } from "./train-datas.service";

describe("TrainDatasController", () => {
  let controller: TrainDatasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrainDatasController],
      providers: [TrainDatasService],
    }).compile();

    controller = module.get<TrainDatasController>(TrainDatasController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });
});
