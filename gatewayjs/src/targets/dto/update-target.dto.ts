import { PartialType } from "@nestjs/mapped-types";
import { CreateTargetDto } from "./create-target.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateTargetDto extends PartialType(CreateTargetDto) {
	@ApiPropertyOptional()
	aliases?: string[];
	@ApiPropertyOptional()
	data?: object;
	@ApiProperty()
	name?: string;
	@ApiProperty()
	type?: string;
}
