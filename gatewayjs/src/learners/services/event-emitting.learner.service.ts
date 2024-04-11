import { Inject, Injectable } from "@nestjs/common";
import EventEmitter from "events";
import EventEmittingService from "../../generics/services/wrappers/event-emitting.service";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { AuthorizeLearnerDto } from "../dto/authorize-learner/authorize-learner.dto";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerService } from "./interfaces/learner.service.interface";
import { LearnerService } from "./learner.service";

@Injectable()
export class EventEmittingLearnerService
	extends EventEmittingService<
		Learner,
		WithCurrentUser<CreateLearnerDto>,
		WithCurrentUser<UpdateLearnerDto>
	>
	implements ILearnerService {
	service: ILearnerService;
	constructor(
		@Inject(LearnerService) service: ILearnerService,
		@Inject("learnerEventEmitter") eventEmitter: EventEmitter,
	) {
		super(service, eventEmitter, Learner.name);
	}
	authorizeLearner(args: AuthorizeLearnerDto): Promise<void> {
		return this.service.authorizeLearner(args);
	}
}
