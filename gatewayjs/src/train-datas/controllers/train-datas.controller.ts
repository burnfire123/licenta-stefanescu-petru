import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataService } from "../services/train-data.service.interface";
import { TrainDataService } from "../services/train-datas.service";
import { ITrainDataController } from "./train-data.controller.interface";

@Controller("trainData")
export class TrainDatasController extends CRUDController<TrainData, CreateTrainDataDto, UpdateTrainDataDto> implements ITrainDataController {
	constructor(@Inject(TrainDataService) trainDatasService: ITrainDataService) {
		super(trainDatasService);
	}
}
