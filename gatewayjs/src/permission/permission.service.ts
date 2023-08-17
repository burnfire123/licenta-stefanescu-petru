import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "../business/crudservice/crudservice";
import { Permission } from "../models/Authorization";
import { IPermissionService } from "./permission.interface";

@Injectable()
export class PermissionService
  extends CRUDService<Permission>
  implements IPermissionService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "permission", {
      name: {
        presence: true,
        type: "string",
      },
    });
  }
}
