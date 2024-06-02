import { PartialType } from "@nestjs/mapped-types";
import { CreateTargetRelationDto } from "./create-target-relation.dto";
import { $Enums } from "@prisma/client";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateTargetRelationDto extends PartialType(CreateTargetRelationDto) {
	@ApiPropertyOptional()
	data?: object;
	@ApiProperty()
	targetAId?: string;
	@ApiProperty()
	targetBId?: string;
	@ApiProperty()
	kind?: $Enums.TargetRelationKind;
}
