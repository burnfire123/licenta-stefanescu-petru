import { WithId, ObjectId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { Target } from "../models/Target";
import { ITargetService } from "../services/TargetService";

export default class TargetController implements ITargetService {
	entityName: EntityName;
	create(data: Target): Promise<WithId<Target>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Target): Promise<WithId<Target>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Target>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Target>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Target>> {
		throw new Error("Method not implemented.");
	}
	
}