import { Controller, Inject } from "@nestjs/common";
import { TrainData, TrainDataDocument } from "../models/traindata";
import { TrainDataDTO } from "../models/traindata/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { ITrainDataService } from "./train-data.interface";
import { EventEmittingTrainDataService } from "./train-data.service";

export interface ITrainDataController extends IBaseController<TrainData, TrainDataDocument, TrainDataDTO> {

}

@Controller("trainData")
export class TrainDataController
  extends BaseController<TrainData, TrainDataDocument, TrainDataDTO>
  implements ITrainDataController
{
  constructor(
    @Inject(EventEmittingTrainDataService) service: ITrainDataService,
  ) {
    super(service);
  }
}
