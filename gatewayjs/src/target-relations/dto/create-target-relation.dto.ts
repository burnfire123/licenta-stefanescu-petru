import { TargetRelationKind } from "../entities/target-relation-kind.entity";

export class CreateTargetRelationDto {
	targetAId: string;
	targetBId: string;
	kind: TargetRelationKind;
	data?: object;
}
