import { TargetRelationKind } from "./target-relation-kind.entity";

export class TargetRelation {
	otherId: string;
	active?: boolean;
	kind: TargetRelationKind;
	data?: object;
}
