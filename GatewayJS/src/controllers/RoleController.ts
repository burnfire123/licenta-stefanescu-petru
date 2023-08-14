import { WithId, ObjectId } from "mongodb";
import { Role } from "../models/Authorization";
import { EntityName } from "../models/EntityName";
import { IRoleService } from "../services/RoleService";

export default class RoleController  implements IRoleService {
	entityName: EntityName;
	create(data: Role): Promise<WithId<Role>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Role): Promise<WithId<Role>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Role>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Role>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Role>> {
		throw new Error("Method not implemented.");
	}
	
}