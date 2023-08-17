import { Controller, Inject } from "@nestjs/common";
import { Role } from "../models/Authorization";
import { BaseController } from "../presentation/base/base.controller";
import { IRoleService } from "./role.interface";
import { RoleService } from "./role.service";

@Controller("role")
export class RoleController
  extends BaseController<Role>
  implements IRoleService
{
  constructor(@Inject(RoleService) service: IRoleService) {
    super(service);
  }
}
