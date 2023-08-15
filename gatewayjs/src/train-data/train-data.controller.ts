import { Controller, Inject } from "@nestjs/common";
import { TrainData } from "src/models/TrainData";
import { BaseController } from "src/presentation/base/base.controller";
import { ITrainDataService } from "./train-data.interface";
import { EventEmittingTrainDataService } from "./train-data.service";

@Controller("trainData")
export class TrainDataController
  extends BaseController<TrainData>
  implements ITrainDataService
{
  constructor(
    @Inject(EventEmittingTrainDataService) service: ITrainDataService,
  ) {
    super(service);
  }
}
