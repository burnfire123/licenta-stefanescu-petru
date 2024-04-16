import { Operation } from "../../generics/operations/operation";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";

export class GetContentFiltersGroupedByMatchActionOperation extends Operation<
	void,
	{
		delete: Omit<ContentFilter, "rejectedContent">[];
		reject: Omit<ContentFilter, "rejectedContent">[];
	}
> {
	execute(
		data: void,
	): Promise<{ delete: Omit<ContentFilter, "rejectedContent">[]; reject: Omit<ContentFilter, "rejectedContent">[] }> {
		return this.contentFiltersRepository.getContentFiltersGroupedByMatchAction();
	}
	constructor(private contentFiltersRepository: IContentFilterRepository) {
		super();
	}
}
