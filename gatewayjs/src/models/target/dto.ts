import { Type } from "class-transformer";
import { ArrayMinSize, IsArray, IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";
import { TargetRelation } from "./targetrelation";

export class TargetDTO {
	@IsString()
	@IsNotEmpty()
	name: string;
	@IsString()
	@IsNotEmpty()
	type: string;
	@IsObject()
	@IsOptional()
	data?: object;
	@IsArray()
	@IsOptional()
	@ArrayMinSize(1)
	@Type(()=>String)
	aliases?: string[];
	@IsArray()
	@IsOptional()
	@ArrayMinSize(1)
	@Type(()=>TargetRelation)
	relations?: TargetRelation[];
}