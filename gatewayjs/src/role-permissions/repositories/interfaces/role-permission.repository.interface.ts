import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { CreateRolePermissionDto } from "../../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../../dto/update-role-permission.dto";
import { RolePermission, RolePermissionDocument } from "../../entities/role-permission.entity";

export interface IRolePermissionRepository extends IMongoRepository<RolePermission, RolePermissionDocument, CreateRolePermissionDto, UpdateRolePermissionDto> {

}