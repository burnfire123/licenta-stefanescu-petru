import { Db, ObjectId, WithId } from "mongodb";
import { TrainData } from "../models/TrainData";
import { CRUDService, ICRUDService } from "./CRUDService";
import CreateOperation from "./operations/CreateOperation";
import CreateTrainDataOperation from "./operations/TrainData/CreateOperation";
import UpdateOperation from "./operations/UpdateOperation";
import UpdateTrainDataOperation from "./operations/TrainData/UpdateOperation";
import EmitEventServiceDecorator from "./decorators/EmitEventServiceDecorator";
import { Injectable } from "@nestjs/common";

export interface ITrainDataService extends ICRUDService<TrainData> {

}

@Injectable()
export class TrainDataService extends CRUDService<TrainData> implements ITrainDataService{
	constructor(dbConnection: Db) {
		super(dbConnection, "trainData", {
			paragraph: {
				type: "string",
				presence: true
			}, labels: {
				type: "array",
				presence: true
			}, articleId: {
				presence: true
			}
		});
	}
	protected createOperation: CreateOperation<TrainData> = new CreateTrainDataOperation(this.dbConnection, this.entityName, this.constraints);
	protected updateOperation: UpdateOperation<TrainData> = new UpdateTrainDataOperation(this.dbConnection, this.entityName, this.constraints);
	create(data: Partial<TrainData>): Promise<WithId<TrainData>> {
		return this.createOperation.execute(data);
	}
	update(id: ObjectId, data: TrainData): Promise<WithId<TrainData>> {
		return this.updateOperation.execute({ _id: id, ...data });
	}

}

@Injectable()
export class EventEmittingTrainDataService extends EmitEventServiceDecorator<TrainData> implements ITrainDataService {
	service: ITrainDataService;
}