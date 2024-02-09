import { TargetRelationKind } from "./TargetRelationKind";

export interface TargetRelation {
	otherId: string;
	active: boolean;
	kind: TargetRelationKind;
	data: object;
}
