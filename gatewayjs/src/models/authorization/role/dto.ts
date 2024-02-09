import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class RoleDTO {
	@IsBoolean()
	@IsOptional()
	active?: boolean;
	@IsString()
	@IsNotEmpty()
	name: string;
}