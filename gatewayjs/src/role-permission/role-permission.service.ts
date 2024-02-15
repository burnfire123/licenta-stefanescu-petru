import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Permission } from "../models/authorization/permission";
import { Role } from "../models/authorization/role";
import { RolePermission, RolePermissionDocument } from "../models/authorization/rolepermission";
import { RolePermissionDTO, rolePermissionJoiSchema } from "../models/authorization/rolepermission/dto";
import FindByIdOperation from "../operations/FindByIdOperation";
import { idJoiSchema } from "../utils/validation/id.joischema";
import { IRolePermissionService } from "./role-permission.interface";

@Injectable()
export class RolePermissionService
  extends CRUDService<RolePermission, RolePermissionDocument, RolePermissionDTO>
  implements IRolePermissionService
{
  private findRoleByIdOperation: FindByIdOperation<Role> =
    new FindByIdOperation(this.roleModel);
  private findPermissionByIdOperation: FindByIdOperation<Permission> =
    new FindByIdOperation(this.permissionModel);
  constructor(
    @InjectModel(RolePermission.name)
    rolePermissionModel: Model<RolePermissionDocument>,
    @InjectModel(Role.name)
    private roleModel: Model<Role>,
    @InjectModel(Permission.name)
    private permissionModel: Model<Permission>,
  ) {
    super(rolePermissionModel, rolePermissionJoiSchema);
  }

  async create(data: RolePermissionDTO): Promise<RolePermissionDocument> {
    await this.validateCreateData(data);
    const role = await this.findRoleByIdOperation.execute(data.roleId);
    const permission = await this.findPermissionByIdOperation.execute(
      data.permissionId,
    );
    return super.createInternal(
      {
        ...data,
        role,
        permission,
        active: data.active ?? true
      },
    );
  }

  async update(id: string, data: RolePermissionDTO): Promise<RolePermissionDocument> {
    await idJoiSchema.validateAsync(id);
    await this.joiSchema.validateAsync(data);
    const role = await this.findRoleByIdOperation.execute(data.roleId);
    const permission = await this.findPermissionByIdOperation.execute(
      data.permissionId,
    );
    return super.updateInternal(
      id,
      {
        ...data,
        role,
        permission,
        active: data.active ?? true
      },
    );
  }
}
