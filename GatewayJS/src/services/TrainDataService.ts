import { Db, WithId } from "mongodb";
import { TrainData } from "../models/TrainData";
import { CRUDService, ICRUDService } from "./CRUDService";

export interface ITrainDataService extends ICRUDService<TrainData> {

}

export class TrainDataService extends CRUDService<TrainData> implements ITrainDataService{
	constructor(dbConnection: Db) {
		super(dbConnection, "trainData", {
			sentence: {
				type: "string",
				presence: true
			}, labels: {
				type: "array",
				length: {
					minimum: 1
				}
			}, articleId: {
				presence: true
			}
		}); }
	create(data: Partial<TrainData>): Promise<WithId<TrainData>> {
		return this.createOperation.execute(data);
	}

}