import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class PermissionDTO {
	@IsString()
	@IsNotEmpty()
	name: string;
	@IsBoolean()
	@IsOptional()
	active?: boolean;
}