import { TargetRelation } from "../../target-relations/entities/target-relation.entity";
import { ITargetRelationRepository } from "src/src/target-relations/repositories/target-relation.repository.interface";
import { Operation } from "../../generics/operations/operation";

type TInput = string;
type TOutput = TargetRelation[];

export class GetTargetRelationsOperation extends Operation<TInput, TOutput> {
	constructor(private readonly targetRelationRepository: ITargetRelationRepository) {
		super();
	}
	execute(data: string): Promise<TOutput> {
		return this.targetRelationRepository.getTargetRelationsByTargetId(data);
	}

}