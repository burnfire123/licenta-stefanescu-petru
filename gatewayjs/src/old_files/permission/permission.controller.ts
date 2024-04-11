import { Controller, Inject } from "@nestjs/common";
import {
	Permission,
	PermissionDocument,
} from "../../models/authorization/permission";
import { PermissionDTO } from "../../models/authorization/permission/dto";
import { BaseController } from "../../presentation/base/base.controller";
import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { IPermissionService } from "./permission.interface";
import { PermissionService } from "./permission.service";

@Controller("permission")
export class PermissionController
	extends BaseController<Permission, PermissionDocument, PermissionDTO>
	implements ICRUDController<Permission, PermissionDocument, PermissionDTO>
{
	constructor(@Inject(PermissionService) service: IPermissionService) {
		super(service);
	}
}
