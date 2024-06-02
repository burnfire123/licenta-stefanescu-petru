import { PartialType } from "@nestjs/mapped-types";
import { CreateRolePermissionDto } from "./create-role-permission.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateRolePermissionDto extends PartialType(
	CreateRolePermissionDto,
) {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	permissionId?: string;
	@ApiProperty()
	roleId?: string;
}
