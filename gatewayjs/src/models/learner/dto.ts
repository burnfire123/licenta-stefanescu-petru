import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsMongoId, IsOptional, IsString } from "class-validator";
import { LearnerConfig } from ".";

export class LearnerDTO {
	@IsBoolean()
	@IsOptional()
	active?: boolean;
	@IsString()
	@IsMongoId()
	userId: string;
	@IsArray()
	@IsOptional()
	@Type(()=>LearnerConfig)
	configs?: LearnerConfig[];
}