import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type TInput = WithId<UpdateTargetDto>;
type TOutput = Target;

export class UpdateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(targetJoiSchema);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: TInput): Promise<Target> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		await this.findTargetByIdOperation.execute(data.id);
		return this.targetRepository.update(data.id, data);
	}

}