import { Controller, Inject } from "@nestjs/common";
import { RolePermission } from "../models/Authorization";
import { BaseController } from "../presentation/base/base.controller";
import { IRolePermissionService } from "./role-permission.interface";
import { RolePermissionService } from "./role-permission.service";

@Controller("rolePermission")
export class RolePermissionController
  extends BaseController<RolePermission>
  implements IRolePermissionService
{
  constructor(@Inject(RolePermissionService) service: IRolePermissionService) {
    super(service);
  }
}
