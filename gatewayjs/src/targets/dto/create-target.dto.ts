import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateTargetDto {
	@ApiProperty()
	name: string;
	@ApiProperty()
	type: string;
	@ApiPropertyOptional()
	data?: object;
	@ApiPropertyOptional()
	aliases?: string[];
}
