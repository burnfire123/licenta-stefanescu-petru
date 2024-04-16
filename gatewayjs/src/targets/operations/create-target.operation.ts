import Joi from "joi";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { CreateTargetDto } from "../dto/create-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type TInput = CreateTargetDto;
type TOutput = Target;

export class CreateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.validateInputOperation = new ValidateInputOperation(targetJoiSchema);
	}
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: CreateTargetDto): Promise<Target> {
		await this.validateInputOperation.execute(data);
		return this.targetRepository.create(data);
	}

}