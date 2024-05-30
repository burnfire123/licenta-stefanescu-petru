import { ICountAllRepository } from "../../../generics/repositories/interfaces/countallrepository.interface";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateContentFilterDto } from "../../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../../dto/update-content-filter.dto";
import { ContentFilter } from "../../entities/content-filter.entity";

export interface IContentFilterRepository
	extends ICRUDRepository<
		ContentFilter,
		CreateContentFilterDto,
		UpdateContentFilterDto
	>, ICountAllRepository {
	getContentFiltersGroupedByMatchAction(): Promise<{
		reject: Omit<ContentFilter, "rejectedContent">[];
		delete: Omit<ContentFilter, "rejectedContent">[];
	}>;
	increaseUsageCounter(ruleId: string, value: number): Promise<void>;
}
