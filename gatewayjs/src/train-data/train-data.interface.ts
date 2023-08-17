import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { TrainData } from "../models/TrainData";

export interface ITrainDataService extends ICRUDService<TrainData> {}
