import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateRolePermissionDto } from "../../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../../dto/update-role-permission.dto";
import { RolePermission } from "../../entities/role-permission.entity";

export interface IRolePermissionRepository
	extends ICRUDRepository<
		RolePermission,
		CreateRolePermissionDto,
		UpdateRolePermissionDto
	> { }
