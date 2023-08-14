import { WithId, ObjectId } from "mongodb";
import { Permission } from "../models/Authorization";
import { EntityName } from "../models/EntityName";
import { IPermissionService } from "../services/PermissionService";

export default class PermissionController implements IPermissionService {
	entityName: EntityName;
	create(data: Permission): Promise<WithId<Permission>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Permission): Promise<WithId<Permission>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Permission>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Permission>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Permission>> {
		throw new Error("Method not implemented.");
	}
	
}