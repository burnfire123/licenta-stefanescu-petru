import Joi from "joi";
import { idJoiSchema } from "src/src/generics/joischemas/id.joischema";
import FindByIdOperation from "src/src/generics/operations/crud/find-by-id.operation";
import { Operation } from "src/src/generics/operations/operation";
import { WithId } from "src/src/generics/types/with-id.type";
import { Target } from "src/src/targets/entities/target.entity";
import { ITargetRepository } from "src/src/targets/repositories/interfaces/target.repository.interface";
import { UpdateTargetRelationDto } from "../dto/update-target-relation.dto";
import { TargetRelation } from "../entities/target-relation.entity";
import { ITargetRelationRepository } from "../repositories/target-relation.repository.interface";

type TInput = WithId<UpdateTargetRelationDto>;
type TOutput = TargetRelation;

export class UpdateTargetRelationOperation extends Operation<TInput, TOutput> {
	constructor(
		targetRepository: ITargetRepository,
		private readonly targetRelationRepository: ITargetRelationRepository,
		private readonly targetRelationJoiSchema: Joi.ObjectSchema,
	) {
		super();
		this.findTargetRelationByIdOperation = new FindByIdOperation(targetRelationRepository);
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
	}
	private readonly findTargetRelationByIdOperation: FindByIdOperation<TargetRelation>;
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	async execute(data: TInput): Promise<TOutput> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			this.targetRelationJoiSchema.validateAsync(data, { abortEarly: false }),
		]);
		await this.findTargetRelationByIdOperation.execute(data.id);
		await this.findTargetByIdOperation.execute(data.targetAId);
		await this.findTargetByIdOperation.execute(data.targetBId);
		return this.targetRelationRepository.update(data.id, data);
	}

}