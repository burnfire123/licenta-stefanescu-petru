import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateUserRoleDto } from "../../dto/create-user-role.dto";
import { UpdateUserRoleDto } from "../../dto/update-user-role.dto";
import { UserRole } from "../../entities/user-role.entity";

export interface IUserRoleRepository extends ICRUDRepository<UserRole, CreateUserRoleDto, UpdateUserRoleDto> {
	getUsersRoleAndPermissionNames(userId: string): Promise<{ roles: Set<string>, permissions: Set<string> }>;
}