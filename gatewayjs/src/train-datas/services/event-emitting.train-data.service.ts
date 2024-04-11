import { Inject, Injectable } from "@nestjs/common";
import { learnerEventEmitterProvider } from "../../event-emitters/providers/learner.event-emitter";
import EventEmittingService from "../../generics/services/wrappers/event-emitting.service";
import { EventEmitter } from "stream";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataService } from "./train-data.service.interface";
import { TrainDataService } from "./train-datas.service";

@Injectable()
export class EventEmittingTrainDataService extends EventEmittingService<TrainData, CreateTrainDataDto, UpdateTrainDataDto> implements ITrainDataService {
	constructor(
		@Inject(TrainDataService) trainDataService: ITrainDataService,
		@Inject("learnerEventEmitter") learnerEventEmitter: EventEmitter
	) {
		super(trainDataService, learnerEventEmitter, TrainData.name)
	}
}