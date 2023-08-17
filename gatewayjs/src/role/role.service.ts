import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "../business/crudservice/crudservice";
import { Role } from "../models/Authorization";
import { IRoleService } from "./role.interface";

@Injectable()
export class RoleService extends CRUDService<Role> implements IRoleService {
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "role", {
      name: {
        presence: true,
        type: "string",
      },
    });
  }
}
