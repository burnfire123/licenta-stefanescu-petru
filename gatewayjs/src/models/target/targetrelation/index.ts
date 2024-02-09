import { IsBoolean, IsNotEmpty, IsObject, IsOptional, IsString, Matches } from "class-validator";
import { TargetRelationKind } from "./TargetRelationKind";

export class TargetRelation {
	@IsString()
	@IsNotEmpty()
	otherId: string;
	@IsBoolean()
	active: boolean;
	@IsString()
	@Matches(/^(parent|child)$/)
	kind: TargetRelationKind;
	@IsObject()
	@IsOptional()
	data: object;
}
