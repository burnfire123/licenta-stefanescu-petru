import { Controller, Inject } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";
import { IPermissionService } from "../services/permission.service.interface";
import { PermissionsService } from "../services/permissions.service";
import { IPermissionController } from "./permission.controller.interface";

@Controller("permission")
export class PermissionsController extends CRUDController<Permission, CreatePermissionDto, UpdatePermissionDto> implements IPermissionController {
	constructor(
		@Inject(PermissionsService) permissionService: IPermissionService
	) {
		super(permissionService);
	}
}
