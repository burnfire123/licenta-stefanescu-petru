import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { CreateTargetDto } from "../dto/create-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type TInput = CreateTargetDto;
type TOutput = Target;

export class CreateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, private targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	async execute(data: CreateTargetDto): Promise<Target> {
		await this.targetJoiSchema.validateAsync(data, { abortEarly: false });
		return this.targetRepository.create(data);
	}

}