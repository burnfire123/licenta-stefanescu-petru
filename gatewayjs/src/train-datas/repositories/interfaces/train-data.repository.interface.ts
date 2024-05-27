import { ICountAllRepository } from "../../../generics/repositories/interfaces/countallrepository.interface";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateTrainDataDto } from "../../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../../dto/update-train-data.dto";
import { TrainData } from "../../entities/train-data.entity";

export interface ITrainDataRepository
	extends ICRUDRepository<TrainData, CreateTrainDataDto, UpdateTrainDataDto>, ICountAllRepository { }
