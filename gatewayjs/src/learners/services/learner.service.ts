import { Inject, Injectable } from "@nestjs/common";
import CRUDService from "../../generics/services/crud.service";
import { IUserRoleRepository } from "../../user-roles/repositories/interfaces/user-role.repository.interface";
import { UserRoleRepository } from "../../user-roles/repositories/user-role.repository";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UserRepository } from "../../users/repositories/user.repository";
import { AuthorizeLearnerDto } from "../dto/authorize-learner/authorize-learner.dto";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { learnerJoiSchema } from "../schemas/joi/learner.joi.schema";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import AuthorizeLearnerOperation from "../operations/authorize-learner.operation";
import { CreateLearnerOperation } from "../operations/create-learner.operation";
import { UpdateLearnerOperation } from "../operations/update-learner.operation";
import { ILearnerRepository } from "../repositories/interfaces/learner.repository.interface";
import { LearnerRepository } from "../repositories/learner.repository";
import { ILearnerService } from "./interfaces/learner.service.interface";

@Injectable()
export class LearnerService extends CRUDService<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>> implements ILearnerService {
	authorizeLearner(args: AuthorizeLearnerDto): Promise<void> {
		return this.authorizeLearnerOperation.execute(args);
	}
	constructor(
		@Inject(LearnerRepository) learnerRepository: ILearnerRepository,
		@Inject(UserRepository) userRepository: IUserRepository,
		@Inject(UserRoleRepository) userRoleRepository: IUserRoleRepository,
	) {
		super(learnerRepository, learnerJoiSchema);
		this.authorizeLearnerOperation = new AuthorizeLearnerOperation(
			learnerRepository, userRepository, userRoleRepository
		);
		this.createOperation = new CreateLearnerOperation(learnerRepository, learnerJoiSchema, userRepository);
		this.updateOperation = new UpdateLearnerOperation(learnerRepository, learnerJoiSchema, userRepository);
	}
	private readonly authorizeLearnerOperation: AuthorizeLearnerOperation;
}