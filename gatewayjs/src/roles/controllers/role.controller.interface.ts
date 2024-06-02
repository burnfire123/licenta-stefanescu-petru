import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";

export interface IRoleController
	extends ICRUDController<Role, CreateRoleDto, UpdateRoleDto> { }