import { PartialType } from "@nestjs/mapped-types";
import { CreateUserRoleDto } from "./create-user-role.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateUserRoleDto extends PartialType(CreateUserRoleDto) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	roleId?: string;
	@ApiProperty()
	userId?: string;
}