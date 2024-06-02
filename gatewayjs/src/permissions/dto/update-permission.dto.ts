import { PartialType } from "@nestjs/mapped-types";
import { CreatePermissionDto } from "./create-permission.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdatePermissionDto extends PartialType(CreatePermissionDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	name?: string;
}
