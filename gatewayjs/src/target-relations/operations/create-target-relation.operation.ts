import Joi from "joi";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { Operation } from "../../generics/operations/operation";
import { Target } from "../../targets/entities/target.entity";
import { ITargetRepository } from "../../targets/repositories/interfaces/target.repository.interface";
import { CreateTargetRelationDto } from "../dto/create-target-relation.dto";
import { TargetRelation } from "../entities/target-relation.entity";
import { ITargetRelationRepository } from "../repositories/target-relation.repository.interface";

type TInput = CreateTargetRelationDto;
type TOutput = TargetRelation;

export class CreateTargetRelationOperation extends Operation<TInput, TOutput> {
	constructor(
		targetRepository: ITargetRepository,
		private readonly targetRelationRepository: ITargetRelationRepository,
		private readonly targetRelationJoiSchema: Joi.ObjectSchema) {
		super();
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
	}
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	async execute(data: CreateTargetRelationDto): Promise<TargetRelation> {
		await this.targetRelationJoiSchema.validateAsync(data, { abortEarly: false });
		await this.findTargetByIdOperation.execute(data.targetAId);
		await this.findTargetByIdOperation.execute(data.targetBId);
		return this.targetRelationRepository.create(data);
	}

}