import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationService } from "../services/publication.service.interface";
import { PublicationService } from "../services/publications.service";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { publicationSwaggerSchema } from "../schemas/swagger/publication.swagger.schema";

@Controller("publication")
@BasicSwaggerController()
export class PublicationsController extends CRUDController<Publication, CreatePublicationDto, UpdatePublicationDto> {
	constructor(@Inject(PublicationService) publicationsService: IPublicationService) {
		super(publicationsService);
	}
	@Post()
	@ApiOkResponse({
		schema: publicationSwaggerSchema
	})
	create(@Body() data: CreatePublicationDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: publicationSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Publication not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: publicationSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Publication not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: publicationSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: publicationSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Publication not found",
	})
	update(@Param("id") id: string, @Body() data: UpdatePublicationDto) {
		return super.update(id, data);
	}
}
