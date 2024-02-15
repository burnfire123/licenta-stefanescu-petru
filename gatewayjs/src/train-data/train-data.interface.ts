import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { TrainData, TrainDataDocument } from "../models/traindata";
import { TrainDataDTO } from "../models/traindata/dto";

export interface ITrainDataService extends ICRUDService<TrainData, TrainDataDocument, TrainDataDTO> {}
