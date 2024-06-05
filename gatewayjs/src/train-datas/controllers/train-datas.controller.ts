import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataService } from "../services/train-data.service.interface";
import { ITrainDataController } from "./train-data.controller.interface";
import { BasicSwaggerController } from "../../generics/controllers/basic-swagger-controller-decorators";
import { ApiNotFoundResponse, ApiOkResponse } from "@nestjs/swagger";
import { trainDataSwaggerSchema } from "../schemas/swagger/train-data.swagger.schema";
import { EventfulTrainDataService } from "../services/eventful.train-data.service";

@Controller("trainData")
@BasicSwaggerController()
export class TrainDatasController extends CRUDController<TrainData, CreateTrainDataDto, UpdateTrainDataDto> implements ITrainDataController {
	constructor(@Inject(EventfulTrainDataService) trainDatasService: ITrainDataService) {
		super(trainDatasService);
	}
	@Post()
	@ApiOkResponse({
		schema: trainDataSwaggerSchema
	})
	create(@Body() data: CreateTrainDataDto) {
		return super.create(data);
	}
	@Delete(":id")
	@ApiOkResponse({
		schema: trainDataSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Training data not found",
	})
	delete(@Param("id") id: string) {
		return super.delete(id);
	}
	@Get(":id")
	@ApiOkResponse({
		schema: trainDataSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Training data not found",
	})
	findById(@Param("id") id: string) {
		return super.findById(id);
	}
	@Get()
	@ApiOkResponse({
		schema: {
			type: "array",
			items: trainDataSwaggerSchema
		}
	})
	getAll() {
		return super.getAll();
	}
	@Put(":id")
	@ApiOkResponse({
		schema: trainDataSwaggerSchema
	})
	@ApiNotFoundResponse({
		description: "Training data not found",
	})
	update(@Param("id") id: string, @Body() data: UpdateTrainDataDto) {
		return super.update(id, data);
	}
}
