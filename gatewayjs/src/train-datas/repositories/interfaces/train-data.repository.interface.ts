import { IMongoRepository } from "src/src/generics/repositories/interfaces/mongorepository.interface";
import { CreateTrainDataDto } from "../../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../../dto/update-train-data.dto";
import { TrainData, TrainDataDocument } from "../../entities/train-data.entity";

export interface ITrainDataRepository extends IMongoRepository<TrainData, TrainDataDocument, CreateTrainDataDto, UpdateTrainDataDto> {

}