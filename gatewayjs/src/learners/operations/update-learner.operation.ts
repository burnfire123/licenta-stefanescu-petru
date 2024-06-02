import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { idJoiSchema } from "../../generics/schemas/joischemas/id.joischema";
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

type TInput = WithCurrentUser<UpdateLearnerDto>;
type TOutput = Learner;

export class UpdateLearnerOperation extends Operation<TInput, TOutput> {
	constructor(
		private readonly learnerRepository: ILearnerRepository,
		learnerJoiSchema: Joi.ObjectSchema,
		userRepository: IUserRepository
	) {
		super();
		this.findUserByIdOperation = new FindByIdOperation(userRepository);
		this.findLearnerByIdOperation = new FindByIdOperation(learnerRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(learnerJoiSchema);
	}
	private readonly findUserByIdOperation: FindByIdOperation<User>;
	private readonly findLearnerByIdOperation: FindByIdOperation<Learner>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: WithId<WithCurrentUser<UpdateLearnerDto>>): Promise<Learner> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		await this.findLearnerByIdOperation.execute(data.id);
		const user = await this.findUserByIdOperation.execute(data.currentUser?.id);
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