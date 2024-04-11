import { ICRUDService } from "../../../generics/services/interfaces/crudservice.interface";
import { CreateContentFilterDto } from "../../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../../dto/update-content-filter.dto";
import { ContentFilter } from "../../entities/content-filter.entity";

export interface IContentFilterService
	extends ICRUDService<
		ContentFilter,
		CreateContentFilterDto,
		UpdateContentFilterDto
	> {
	applyFilter({ ruleId }: { ruleId: string }): Promise<any>;
	applyFilters(): Promise<any>;
}
