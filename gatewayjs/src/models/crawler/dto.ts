import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { CrawlerConfig } from ".";

export class CrawlerDTO {
	@IsString()
	@IsNotEmpty()
	type: string;
	@IsBoolean()
	@IsOptional()
	active?: boolean;
	@IsArray()
	@IsOptional()
	@Type(()=>CrawlerConfig)
	configs?: CrawlerConfig[];
	@IsString()
	@IsMongoId()
	userId: string;
}