import {
	Controller, Inject,
} from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";
import { IRoleService } from "../services/role.service.interface";
import { RoleService } from "../services/roles.service";
import { IRoleController } from "./role.controller.interface";

@Controller("role")
export class RoleController
	extends CRUDController<Role, CreateRoleDto, UpdateRoleDto>
	implements IRoleController {
	constructor(@Inject(RoleService) service: IRoleService) {
		super(service);
	}
}