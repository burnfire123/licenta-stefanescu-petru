import { TargetRelationKind } from "./TargetRelationKind";

export class TargetRelation {
	otherId: string;
	active?: boolean;
	kind: TargetRelationKind;
	data?: object;
}
