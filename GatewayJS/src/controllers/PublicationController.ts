import { WithId, ObjectId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { Publication } from "../models/Publication";
import { IPublicationService } from "../services/PublicationService";

export default class PublicationController implements IPublicationService {
	entityName: EntityName;
	create(data: Publication): Promise<WithId<Publication>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: Publication): Promise<WithId<Publication>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<Publication>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<Publication>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<Publication>> {
		throw new Error("Method not implemented.");
	}
	
}