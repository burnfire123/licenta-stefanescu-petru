import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { RolePermission } from "../models/Authorization";
import { IRolePermissionService } from "./role-permission.interface";

@Injectable()
export class RolePermissionService
  extends CRUDService<RolePermission>
  implements IRolePermissionService
{
  constructor(
    @InjectModel(RolePermission.name)
    rolePermissionModel: Model<RolePermission>,
  ) {
    super(rolePermissionModel, ["role", "permission"]);
  }
}
