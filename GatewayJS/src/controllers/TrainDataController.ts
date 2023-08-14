import { WithId, ObjectId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { TrainData } from "../models/TrainData";
import { ITrainDataService } from "../services/TrainDataService";

export default class TrainDataController implements ITrainDataService {
	entityName: EntityName;
	create(data: TrainData): Promise<WithId<TrainData>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: TrainData): Promise<WithId<TrainData>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<TrainData>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<TrainData>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<TrainData>> {
		throw new Error("Method not implemented.");
	}
	
}