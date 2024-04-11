import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { CreateTargetDto } from "../dto/create-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";
import FindTargetCyclicDependenciesOperation from "./find-target-cyclic-dependency.operation";

type TInput = CreateTargetDto;
type TOutput = Target;

export class CreateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, private targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
		this.findTargetCyclicDependenciesOperation = new FindTargetCyclicDependenciesOperation(targetRepository);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	private readonly findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation;
	async execute(data: CreateTargetDto): Promise<Target> {
		await this.targetJoiSchema.validateAsync(data, { abortEarly: false });
		const { relations } = data;
		if (relations?.length) {
			await Promise.all(relations.map(relation => this.findTargetByIdOperation.execute(relation.otherId)));
			const hasCycles =
				await this.findTargetCyclicDependenciesOperation.execute({
					relations,
				});
			if (hasCycles) {
				throw new ConflictException({
					error: `Creating this target would create a cyclic dependency.`,
					relations,
				});
			}
		}
		return this.targetRepository.create(data);
	}

}