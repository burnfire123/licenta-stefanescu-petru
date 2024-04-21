import { Inject, Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { EVENT_NAMES } from "../../events/event-names";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { AuthorizeLearnerDto } from "../dto/authorize-learner/authorize-learner.dto";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerService } from "./interfaces/learner.service.interface";
import { LearnerService } from "./learner.service";

@Injectable()
export class EventfulLearnerService
	implements ILearnerService {
	constructor(
		@Inject(LearnerService) private readonly service: ILearnerService,
		@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2,
	) {
	}
	async create(data: WithCurrentUser<CreateLearnerDto>): Promise<Learner> {
		const result = await this.service.create(data);
		this.eventEmitter.emit(EVENT_NAMES.LEARNER.CREATE, {
			payload: result,
		});
		return result;
	}
	async update(id: string, data: WithCurrentUser<UpdateLearnerDto>): Promise<Learner> {
		const result = await this.service.update(id, data);
		this.eventEmitter.emit(EVENT_NAMES.LEARNER.UPDATE, {
			payload: result,
		});
		return result;
	}
	getAll(): Promise<Learner[]> {
		return this.service.getAll();
	}
	findById(id: string): Promise<Learner> {
		return this.service.findById(id);
	}
	async delete(id: string): Promise<Learner> {
		const result = await this.service.delete(id);
		this.eventEmitter.emit(EVENT_NAMES.LEARNER.DELETE, {
			payload: result,
		});
		return result;
	}
	authorizeLearner(args: AuthorizeLearnerDto): Promise<void> {
		return this.service.authorizeLearner(args);
	}
}
