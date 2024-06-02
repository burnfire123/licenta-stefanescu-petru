import { PartialType } from "@nestjs/mapped-types";
import { CreateArticleDto } from "./create-article.dto";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateArticleDto extends PartialType(CreateArticleDto) {
	@ApiProperty()
	content?: string;
	@ApiPropertyOptional()
	description?: string;
	@ApiProperty()
	name?: string;
	@ApiProperty()
	publicationId?: string;
	@ApiProperty()
	url?: string;
}
