import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Post,
	Put,
} from "@nestjs/common";
import { ICRUDService } from "../services/interfaces/crudservice.interface";
import { ICRUDController } from "./crud.controller.interface";
import { Entity } from "../domain/entity.interface";
import { BasicSwaggerController } from "./basic-swagger-controller-decorators";

@Controller()
@BasicSwaggerController()
export abstract class CRUDController<
	TEntity extends Entity,
	TCreateEntityDto,
	TUpdateEntityDto
> implements ICRUDController<TEntity, TCreateEntityDto, TUpdateEntityDto> {
	constructor(
		protected service: ICRUDService<TEntity, TCreateEntityDto, TUpdateEntityDto>,
	) { }
	@Post()
	async create(@Body() data: TCreateEntityDto): Promise<TEntity> {
		return this.service.create(data);
	}
	@Put(":id")
	async update(
		@Param("id") id: string,
		@Body() data: TUpdateEntityDto,
	): Promise<TEntity> {
		return this.service.update(id, data);
	}
	@Get()
	getAll(): Promise<TEntity[]> {
		return this.service.getAll();
	}
	@Get(":id")
	findById(@Param("id") id: string): Promise<TEntity> {
		return this.service.findById(id);
	}
	@Delete(":id")
	delete(@Param("id") id: string): Promise<TEntity> {
		return this.service.delete(id);
	}
}
