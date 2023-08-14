import { ObjectId, WithId } from "mongodb";
import { IContentFilterService } from "../services/ContentFilterService";
import { ContentFilterRule } from "../models/ContentFilter";
import { EntityName } from "../models/EntityName";

export default class ContentFilterController
	implements IContentFilterService {
	entityName: EntityName;
	create(data: ContentFilterRule): Promise<WithId<ContentFilterRule>> {
		throw new Error("Method not implemented.");
	}
	update(id: ObjectId, data: ContentFilterRule): Promise<WithId<ContentFilterRule>> {
		throw new Error("Method not implemented.");
	}
	getAll(): Promise<WithId<ContentFilterRule>[]> {
		throw new Error("Method not implemented.");
	}
	findById(id: ObjectId): Promise<WithId<ContentFilterRule>> {
		throw new Error("Method not implemented.");
	}
	delete(id: ObjectId): Promise<WithId<ContentFilterRule>> {
		throw new Error("Method not implemented.");
	}
	service: IContentFilterService;
	applyFilter({ type, ruleId }: { type: string; ruleId: ObjectId },
	): Promise<unknown> {
		return this.service.applyFilter({ type, ruleId });
	}
  applyFilters(): Promise<unknown> {
  	return this.service.applyFilters();
  }
}
