import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";

export interface IRolePermissionService
	extends ICRUDService<
		RolePermission,
		CreateRolePermissionDto,
		UpdateRolePermissionDto
	> { }