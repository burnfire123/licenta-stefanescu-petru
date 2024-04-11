import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";

export interface ITrainDataService
	extends ICRUDService<TrainData, CreateTrainDataDto, UpdateTrainDataDto> { }
