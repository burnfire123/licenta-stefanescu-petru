import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { CreateRoleDto } from "../../dto/create-role.dto";
import { UpdateRoleDto } from "../../dto/update-role.dto";
import { Role } from "../../entities/role.entity";

export interface IRoleRepository
	extends ICRUDRepository<Role, CreateRoleDto, UpdateRoleDto> { }
