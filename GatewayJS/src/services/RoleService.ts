import { Db } from "mongodb";
import { Role } from "../models/Authorization";
import { CRUDService, ICRUDService } from "./CRUDService";

export interface IRoleService extends ICRUDService<Role> {
}

export class RoleService extends CRUDService<Role> implements IRoleService {
  constructor(dbConnection: Db) {
    super(dbConnection, "role", {
      name: {
        presence: true,
        type: "string",
      },
    }, {
      permissions: true,
    });
  }
}
