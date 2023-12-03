import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Permission, Role, RolePermission } from "../models/Authorization";
import FindByIdOperation from "../operations/FindByIdOperation";
import { IRolePermissionService } from "./role-permission.interface";

@Injectable()
export class RolePermissionService
  extends CRUDService<RolePermission>
  implements IRolePermissionService
{
  private findRoleByIdOperation: FindByIdOperation<Role> =
    new FindByIdOperation(this.roleModel);
  private findPermissionByIdOperation: FindByIdOperation<Permission> =
    new FindByIdOperation(this.permissionModel);
  constructor(
    @InjectModel(RolePermission.name)
    rolePermissionModel: Model<RolePermission>,
    @InjectModel(Role.name)
    private roleModel: Model<Role>,
    @InjectModel(Permission.name)
    private permissionModel: Model<Permission>,
  ) {
    super(rolePermissionModel);
  }

  async create(data: RolePermission): Promise<RolePermission> {
    const role = await this.findRoleByIdOperation.execute(data?.roleId);
    const permission = await this.findPermissionByIdOperation.execute(
      data?.permissionId,
    );
    return super.create(
      Object.assign({
        ...data,
        role,
        permission,
      }),
    );
  }

  async update(id: string, data: RolePermission): Promise<RolePermission> {
    const role = await this.findRoleByIdOperation.execute(data?.roleId);
    const permission = await this.findPermissionByIdOperation.execute(
      data?.permissionId,
    );
    return super.update(
      id,
      Object.assign({
        ...data,
        role,
        permission,
      }),
    );
  }
}
