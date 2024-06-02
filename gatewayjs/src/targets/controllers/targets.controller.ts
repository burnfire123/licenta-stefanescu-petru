import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { EventfulTargetService } from "../services/eventful.target.service";
import { ITargetService } from "../services/target.service.interface";
import { ITargetController } from "./target.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { targetSwaggerSchema } from "../schemas/swagger/target.swagger.schema";

@Controller("target")
@BasicSwaggerController()
export class TargetsController extends CRUDController<Target, CreateTargetDto, UpdateTargetDto> implements ITargetController {
	constructor(
		@Inject(EventfulTargetService) targetsService: ITargetService
	) {
		super(targetsService);
	}
	@Post()
	@ApiOkResponse({
		schema: targetSwaggerSchema
	})
	create(@Body() data: CreateTargetDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: targetSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: targetSwaggerSchema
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
			items: targetSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: targetSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Content filter not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateTargetDto) {
		return super.update(id, data);
	}
}
