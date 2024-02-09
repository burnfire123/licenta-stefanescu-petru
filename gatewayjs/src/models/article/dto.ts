import { Type } from "class-transformer";
import { IsArray, IsMongoId, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class ArticleDTO {
	@IsString()
	@IsNotEmpty()
	name: string;

	@IsString()
	@IsOptional()
	description?: string;

	@IsArray()
	@MinLength(1)
	@Type(() => String)
	content: string[];

	@IsString()
	@IsNotEmpty()
	@IsMongoId()
	publicationId: string;
}