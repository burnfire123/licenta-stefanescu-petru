import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateRolePermissionDto {
	@ApiPropertyOptional()
	active?: boolean = true;
	@ApiProperty()
	roleId: string;
	@ApiProperty()
	permissionId: string;
}
