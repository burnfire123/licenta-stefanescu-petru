import { Controller, Inject } from "@nestjs/common";
import { Permission } from "src/models/Authorization";
import { BaseController } from "src/presentation/base/base.controller";
import { IPermissionService } from "./permission.interface";
import { PermissionService } from "./permission.service";

@Controller("permission")
export class PermissionController
  extends BaseController<Permission>
  implements IPermissionService
{
  constructor(@Inject(PermissionService) service: IPermissionService) {
    super(service);
  }
}
