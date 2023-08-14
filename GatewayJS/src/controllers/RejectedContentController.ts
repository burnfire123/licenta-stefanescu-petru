import { ObjectId, WithId } from "mongodb";
import { RejectedContent } from "../models/ContentFilter";
import { IRejectedContentService } from "../services/RejectedContentService";
import { EntityName } from "../models/EntityName";

export default class RejectedContentController implements IRejectedContentService {
	entityName: EntityName;
	create(data: RejectedContent): Promise<WithId<RejectedContent>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: RejectedContent): Promise<WithId<RejectedContent>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<RejectedContent>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<RejectedContent>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<RejectedContent>> {
		throw new Error("Method not implemented.");
	}
	service: IRejectedContentService;
	revertRejectedContent(id: ObjectId): Promise<RejectedContent> {
		return this.service.revertRejectedContent(id);
	}

}