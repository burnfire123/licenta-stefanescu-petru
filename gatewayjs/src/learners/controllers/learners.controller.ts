import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { EventfulLearnerService } from "../services/eventful.learner.service";
import { ILearnerService } from "../services/interfaces/learner.service.interface";

export interface ILearnerController
	extends ICRUDController<
		Learner,
		WithCurrentUser<CreateLearnerDto>,
		WithCurrentUser<UpdateLearnerDto>
	> { }

@Controller("learner")
export class LearnerController
	extends CRUDController<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>>
	implements ILearnerController {
	constructor(@Inject(EventfulLearnerService) service: ILearnerService) {
		super(service);
	}
	service: ILearnerService;
}