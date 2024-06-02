import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateArticleDto {
	@ApiProperty()
	name: string;
	@ApiPropertyOptional()
	description?: string;
	@ApiProperty()
	url: string;
	@ApiProperty()
	content: string;
	@ApiProperty()
	publicationId: string;
}
