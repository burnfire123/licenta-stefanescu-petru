import { ICRUDController } from "../../../generics/controllers/crud.controller.interface";
import { ApplyFilterDto } from "../../dto/apply-filter/apply-filter.dto";
import { CreateContentFilterDto } from "../../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../../dto/update-content-filter.dto";
import { ContentFilter } from "../../entities/content-filter.entity";

export interface IContentFilterController extends ICRUDController<ContentFilter, CreateContentFilterDto, UpdateContentFilterDto> {
	applyFilter(data: ApplyFilterDto): Promise<any>;
	applyFilters(): Promise<void>;
}