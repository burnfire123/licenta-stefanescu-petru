import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterService } from "../services/interfaces/content-filter.interface";
import { ContentFiltersService } from "../services/content-filters.service";
import { IContentFilterController } from "./interfaces/content-filter.controller.interface";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { contentFilterSwaggerSchema } from "../schemas/swagger/content-filter.swagger";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";

@Controller("content-filter")
@BasicSwaggerController()
export class ContentFiltersController extends CRUDController<ContentFilter, CreateContentFilterDto, UpdateContentFilterDto> implements IContentFilterController {
	service: IContentFilterService;
	constructor(@Inject(ContentFiltersService) contentFiltersService: IContentFilterService) {
		super(contentFiltersService);
	}
	@Post("/apply.filter")
	@ApiOkResponse()
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	applyFilter(@Body() { ruleId }: { ruleId: string }): Promise<any> {
		return this.service.applyFilter({ ruleId });
	}
	@Post("/apply.filters")
	@ApiOkResponse()
	applyFilters(): Promise<any> {
		return this.service.applyFilters();
	}
	@Post()
	@ApiOkResponse({
		schema: contentFilterSwaggerSchema
	})
	create(@Body() data: CreateContentFilterDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: contentFilterSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: contentFilterSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: contentFilterSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: contentFilterSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateContentFilterDto) {
		return super.update(id, data);
	}
}
