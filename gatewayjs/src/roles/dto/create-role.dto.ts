import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateRoleDto {
	@ApiPropertyOptional()
	active?: boolean;
	@ApiProperty()
	name: string;
}
