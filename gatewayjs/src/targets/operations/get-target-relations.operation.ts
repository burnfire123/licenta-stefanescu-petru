import { Operation } from "../../generics/operations/operation";
import { TargetRelation } from "../entities/target-relation.entity";
import { ITargetRepository } from "../repositories/interfaces/target.repository.interface";

type TInput = string;
type TOutput = TargetRelation[];

export class GetTargetRelationsOperation extends Operation<TInput, TOutput> {
	constructor(private readonly targetRepository: ITargetRepository) {
		super();
	}
	execute(data: string): Promise<TOutput> {
		return this.targetRepository.getTargetRelations(data);
	}

}