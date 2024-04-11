import { Operation } from "../../generics/operations/operation";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";

export class GetContentFiltersGroupedByMatchActionOperation extends Operation<
	void,
	{
		delete: ContentFilter[];
		reject: ContentFilter[];
	}
> {
	execute(
		data: void,
	): Promise<{ delete: ContentFilter[]; reject: ContentFilter[] }> {
		return this.contentFiltersRepository.getContentFiltersGroupedByMatchAction();
	}
	constructor(private contentFiltersRepository: IContentFilterRepository) {
		super();
	}
}
