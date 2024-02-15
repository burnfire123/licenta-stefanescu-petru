import { Controller, Inject } from "@nestjs/common";
import { RolePermission, RolePermissionDocument } from "../models/authorization/rolepermission";
import { RolePermissionDTO } from "../models/authorization/rolepermission/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IRolePermissionService } from "./role-permission.interface";
import { RolePermissionService } from "./role-permission.service";

export interface IRolePermissionController extends IBaseController<RolePermission, RolePermissionDocument, RolePermissionDTO> {

}

@Controller("rolePermission")
export class RolePermissionController
  extends BaseController<RolePermission, RolePermissionDocument, RolePermissionDTO>
  implements IRolePermissionController
{
  constructor(@Inject(RolePermissionService) service: IRolePermissionService) {
    super(service);
  }
}
