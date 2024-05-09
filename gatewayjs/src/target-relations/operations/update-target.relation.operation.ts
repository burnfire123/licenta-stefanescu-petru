import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { Target } from "../../targets/entities/target.entity";
import { ITargetRepository } from "../../targets/repositories/interfaces/target.repository.interface";
import { UpdateTargetRelationDto } from "../dto/update-target-relation.dto";
import { TargetRelation } from "../entities/target-relation.entity";
import { ITargetRelationRepository } from "../repositories/target-relation.repository.interface";

type TInput = WithId<UpdateTargetRelationDto>;
type TOutput = TargetRelation;

export class UpdateTargetRelationOperation extends Operation<TInput, TOutput> {
	constructor(
		targetRepository: ITargetRepository,
		private readonly targetRelationRepository: ITargetRelationRepository,
		targetRelationJoiSchema: Joi.ObjectSchema,
	) {
		super();
		this.findTargetRelationByIdOperation = new FindByIdOperation(targetRelationRepository);
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(targetRelationJoiSchema);
	}
	private readonly findTargetRelationByIdOperation: FindByIdOperation<TargetRelation>;
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: TInput): Promise<TOutput> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		await this.findTargetRelationByIdOperation.execute(data.id);
		await this.findTargetByIdOperation.execute(data.targetAId);
		await this.findTargetByIdOperation.execute(data.targetBId);
		return this.targetRelationRepository.update(data.id, data);
	}

}