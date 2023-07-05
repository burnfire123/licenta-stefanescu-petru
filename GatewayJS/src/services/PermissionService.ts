import { CRUDService, ICRUDService } from "./CRUDService";
import { Permission, PrismaClient } from "@prisma/client";

export interface IPermissionService extends ICRUDService<Permission> {
}

export class PermissionService extends CRUDService<Permission>
  implements IPermissionService {
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "permission", {
      name: {
        presence: true,
        type: "string",
      },
    }, { roles: true });
  }
}
