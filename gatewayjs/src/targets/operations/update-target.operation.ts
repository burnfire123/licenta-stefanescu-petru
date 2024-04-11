import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";
import FindTargetCyclicDependenciesOperation from "./find-target-cyclic-dependency.operation";

type TInput = WithId<UpdateTargetDto>;
type TOutput = Target;

export class UpdateTargetOperation extends Operation<TInput, TOutput> {
	constructor(private targetRepository: ITargetRepository, private targetJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
		this.findTargetCyclicDependenciesOperation = new FindTargetCyclicDependenciesOperation(targetRepository);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	private readonly findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation;
	async execute(data: TInput): Promise<Target> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			this.targetJoiSchema.validateAsync(data, { abortEarly: false }),
		]);
		const { relations } = data;
		if (relations?.length) {
			await Promise.all(relations.map(relation => this.findTargetByIdOperation.execute(relation.otherId)));
			const hasCycles =
				await this.findTargetCyclicDependenciesOperation.execute({
					relations,
				});
			if (relations.some((r) => r.otherId === data.id)) {
				throw new ConflictException({
					error: "Can't have a target relation with itself",
				});
			}
			if (hasCycles) {
				throw new ConflictException({
					error: `Updating this target would create a cyclic dependency.`,
					relations,
				});
			}
		}
		return this.targetRepository.update(data.id, data);
	}

}