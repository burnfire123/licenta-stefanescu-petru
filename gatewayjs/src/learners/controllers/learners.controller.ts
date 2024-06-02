import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { EventfulLearnerService } from "../services/eventful.learner.service";
import { ILearnerService } from "../services/interfaces/learner.service.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { learnerSwaggerSchema } from "../schemas/swagger/learner.swagger.schema";

export interface ILearnerController
	extends ICRUDController<
		Learner,
		WithCurrentUser<CreateLearnerDto>,
		WithCurrentUser<UpdateLearnerDto>
	> { }

@Controller("learner")
@BasicSwaggerController()
export class LearnerController
	extends CRUDController<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>>
	implements ILearnerController {
	constructor(@Inject(EventfulLearnerService) service: ILearnerService) {
		super(service);
	}
	service: ILearnerService;
	@Post()
	@ApiOkResponse({
		schema: learnerSwaggerSchema
	})
	create(@Body() data: CreateLearnerDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: learnerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Learner not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: learnerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Learner not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: learnerSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: learnerSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Learner not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateLearnerDto) {
		return super.update(id, data);
	}
}