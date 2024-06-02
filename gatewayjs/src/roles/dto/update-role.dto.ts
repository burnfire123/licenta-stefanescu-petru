import { PartialType } from "@nestjs/mapped-types";
import { CreateRoleDto } from "./create-role.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateRoleDto extends PartialType(CreateRoleDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	name?: string;
}
