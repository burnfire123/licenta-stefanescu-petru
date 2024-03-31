import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { CreateRoleDto } from "../../dto/create-role.dto";
import { UpdateRoleDto } from "../../dto/update-role.dto";
import { Role, RoleDocument } from "../../entities/role.entity";

export interface IRoleRepository extends IMongoRepository<Role, RoleDocument, CreateRoleDto, UpdateRoleDto> {

}