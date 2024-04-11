import { Inject, Injectable } from "@nestjs/common";
import EventEmitter from "events";
import EventEmittingService from "../../generics/services/wrappers/event-emitting.service";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetService } from "./target.service.interface";
import { TargetService } from "./targets.service";

@Injectable()
export class EventEmittingTargetService
	extends EventEmittingService<Target, CreateTargetDto, UpdateTargetDto>
	implements ITargetService {
	service: ITargetService;
	constructor(
		@Inject(TargetService) service: ITargetService,
		@Inject("learnerEventEmitter") eventEmitter: EventEmitter,
	) {
		super(service, eventEmitter, Target.name);
	}
}
