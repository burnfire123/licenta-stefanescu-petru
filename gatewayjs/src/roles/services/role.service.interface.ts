import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";

export interface IRoleService
	extends ICRUDService<Role, CreateRoleDto, UpdateRoleDto> { }