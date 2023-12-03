import { EntityName } from "../../models/EntityName";
import { TrainData } from "../../models/TrainData";
import { ITrainDataService } from "../../services/TrainDataService";
import { TrainDataService } from "../../services/TrainDataService";
import { mockTrainData } from "../utils";

export const entityName: EntityName = "trainData";
export type Entity = TrainData;
export const ServiceImpl = TrainDataService;
export type ServiceInterface = ITrainDataService;
export const collections: EntityName[] = [entityName, "article"];
export const mockEntity = mockTrainData;