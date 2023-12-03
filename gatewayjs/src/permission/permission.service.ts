import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Permission } from "../models/Authorization";
import { IPermissionService } from "./permission.interface";

@Injectable()
export class PermissionService
  extends CRUDService<Permission>
  implements IPermissionService
{
  constructor(
    @InjectModel(Permission.name) permissionModel: Model<Permission>,
  ) {
    super(permissionModel);
  }
}
