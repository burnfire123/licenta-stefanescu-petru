import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateCrawlerDto {
	@ApiProperty()
	type: string;
	@ApiPropertyOptional()
	active?: boolean;
	@ApiPropertyOptional()
	configs?: object;
}
