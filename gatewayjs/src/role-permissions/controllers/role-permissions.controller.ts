import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { RolePermissionService } from "../services/role-permission.service";
import { IRolePermissionService } from "../services/role-permission.service.interface";
import { IRolePermissionController } from "./role-permission.controller.interface";

@Controller("rolePermission")
export class RolePermissionController
	extends CRUDController<
		RolePermission,
		CreateRolePermissionDto,
		UpdateRolePermissionDto
	>
	implements IRolePermissionController {
	constructor(@Inject(RolePermissionService) service: IRolePermissionService) {
		super(service);
	}
}
