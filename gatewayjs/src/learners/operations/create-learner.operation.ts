import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { UserStatusEnum } from "../../users/entities/user-status.entity";
import { User } from "../../users/entities/user.entity";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { IUserRepository } from "../../users/repositories/interfaces/user.repository.interface";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "../repositories/interfaces/learner.repository.interface";

export class CreateLearnerOperation extends Operation<WithCurrentUser<CreateLearnerDto>, Learner> {
	constructor(
		private readonly learnerRepository: ILearnerRepository,
		private readonly learnerJoiSchema: Joi.ObjectSchema,
		userRepository: IUserRepository
	) {
		super();
		this.findUserByIdOperation = new FindByIdOperation(userRepository);
	}
	private readonly findUserByIdOperation: FindByIdOperation<User>;
	async execute(data: WithCurrentUser<CreateLearnerDto>): Promise<Learner> {
		await this.learnerJoiSchema.validateAsync(data, { abortEarly: false });
		const user = await this.findUserByIdOperation.execute(data.currentUser.id);
		if (user.status === UserStatusEnum.disabled) {
			throw new ConflictException({
				error: "User is disabled",
			});
		}
		return this.learnerRepository.create({
			...data,
			currentUser: user,
		});
	}

}