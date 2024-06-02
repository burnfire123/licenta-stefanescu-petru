import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";

export interface ITrainDataController extends ICRUDController<TrainData, CreateTrainDataDto, UpdateTrainDataDto> {

}