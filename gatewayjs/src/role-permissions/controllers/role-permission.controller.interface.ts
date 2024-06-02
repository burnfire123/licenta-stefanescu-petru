import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";

export interface IRolePermissionController
	extends ICRUDController<
		RolePermission,
		CreateRolePermissionDto,
		UpdateRolePermissionDto
	> { }