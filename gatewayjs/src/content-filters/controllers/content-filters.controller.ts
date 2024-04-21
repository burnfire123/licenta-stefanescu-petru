import { Body, Controller, Inject, Post } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterService } from "../services/interfaces/content-filter.interface";
import { ContentFiltersService } from "../services/content-filters.service";
import { IContentFilterController } from "./interfaces/content-filter.controller.interface";

@Controller("content-filter")
export class ContentFiltersController extends CRUDController<ContentFilter, CreateContentFilterDto, UpdateContentFilterDto> implements IContentFilterController {
	service: IContentFilterService;
	constructor(@Inject(ContentFiltersService) contentFiltersService: IContentFilterService) {
		super(contentFiltersService);
	}
	@Post("/apply.filter")
	applyFilter(@Body() { ruleId }: { ruleId: string }): Promise<any> {
		return this.service.applyFilter({ ruleId });
	}
	@Post("/apply.filters")
	applyFilters(): Promise<any> {
		return this.service.applyFilters();
	}
}
