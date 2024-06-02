import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateUserRoleDto {
	@ApiProperty()
	userId: string;
	@ApiProperty()
	roleId: string;
	@ApiPropertyOptional()
	active: boolean;
}