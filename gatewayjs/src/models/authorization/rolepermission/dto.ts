import { IsBoolean, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class RolePermissionDTO {
	@IsBoolean()
	@IsOptional()
	active?: boolean;
	@IsString()
	@IsNotEmpty()
	@IsMongoId()
	roleId: string;
	@IsString()
	@IsNotEmpty()
	@IsMongoId()
	permissionId: string;
}