import { Db } from "mongodb";
import { TrainData } from "../models/TrainData";
import { ICreateService } from "./CRUDService";

interface ITrainDataService extends ICreateService<TrainData> {

}

export default class TrainDataService implements ITrainDataService {
    constructor(private dbConnection: Db) { }
    create(data: Partial<TrainData>): Promise<TrainData> {
        throw new Error("Method not implemented.");
    }

}