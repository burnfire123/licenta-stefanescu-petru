import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { TargetRelationKind } from "../entities/target-relation-kind.entity";

export class CreateTargetRelationDto {
	@ApiProperty()
	targetAId: string;
	@ApiProperty()
	targetBId: string;
	@ApiProperty()
	kind: TargetRelationKind;
	@ApiPropertyOptional()
	data?: object;
}
