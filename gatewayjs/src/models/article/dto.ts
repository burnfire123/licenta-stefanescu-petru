import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ArticleDTO {
	@IsString()
	@IsNotEmpty()
	name: string;

	@IsString()
	@IsOptional()
	description?: string;

	@IsArray()
	@ArrayMinSize(1)
	@Type(() => String)
	content: string[];

	@IsString()
	@IsNotEmpty()
	@IsMongoId()
	publicationId: string;
}