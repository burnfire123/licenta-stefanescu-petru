import { TargetRelation } from "../entities/target-relation.entity";

export class CreateTargetDto {
	name: string;
	type: string;
	data?: object;
	aliases?: string[];
	relations?: TargetRelation[];
}
