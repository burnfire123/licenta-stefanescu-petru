import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { TrainData } from "src/models/TrainData";

export interface ITrainDataService extends ICRUDService<TrainData> {}
