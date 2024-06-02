import { Inject, Injectable } from "@nestjs/common";
import CRUDService from "../../generics/services/crud.service";
import { CreateRoleDto } from "../dto/create-role.dto";
import { roleJoiSchema } from "../schemas/joi/role.joi.schema";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";
import { IRoleRepository } from "../repositories/interfaces/role.repository.interface";
import { RoleRepository } from "../repositories/role.repository";
import { IRoleService } from "./role.service.interface";
@Injectable()
export class RoleService
	extends CRUDService<Role, CreateRoleDto, UpdateRoleDto>
	implements IRoleService {
	constructor(@Inject(RoleRepository) roleRepository: IRoleRepository) {
		super(roleRepository, roleJoiSchema);
	}
}