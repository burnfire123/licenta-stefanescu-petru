import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { UserStatus } from "../../users/entities/user-status.entity";
import { User } from "../../users/entities/user.entity";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "../repositories/interfaces/learner.repository.interface";

export class UpdateLearnerOperation extends Operation<WithCurrentUser<UpdateLearnerDto>, Learner> {
	constructor(
		private readonly learnerRepository: ILearnerRepository,
		private readonly learnerJoiSchema: Joi.ObjectSchema,
		userRepository: IUserRepository
	) {
		super();
		this.findUserByIdOperation = new FindByIdOperation(userRepository);
		this.findLearnerByIdOperation = new FindByIdOperation(learnerRepository);
	}
	private readonly findUserByIdOperation: FindByIdOperation<User>;
	private readonly findLearnerByIdOperation: FindByIdOperation<Learner>;
	async execute(data: WithId<WithCurrentUser<UpdateLearnerDto>>): Promise<Learner> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			this.learnerJoiSchema.validateAsync(data, { abortEarly: false })
		]);
		await this.findLearnerByIdOperation.execute(data.id);
		const user = await this.findUserByIdOperation.execute(data.currentUser.id);
		if (user.status === UserStatus.disabled) {
			throw new ConflictException({
				error: "User is disabled",
			});
		}
		return this.learnerRepository.update(data.id, {
			...data,
			currentUser: user,
		});
	}

}