import { Controller, Inject } from "@nestjs/common";
import { Role, RoleDocument } from "../models/authorization/role";
import { RoleDTO } from "../models/authorization/role/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IRoleService } from "./role.interface";
import { RoleService } from "./role.service";

export interface IRoleController extends IBaseController<Role, RoleDocument, RoleDTO> {

}

@Controller("role")
export class RoleController
  extends BaseController<Role, RoleDocument, RoleDTO>
  implements IRoleController
{
  constructor(@Inject(RoleService) service: IRoleService) {
    super(service);
  }
}
