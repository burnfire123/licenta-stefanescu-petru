import { CRUDService, ICRUDService } from "./CRUDService";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { PrismaClient, Role } from "@prisma/client";
import { Express } from "express";
import { EntityName } from "../models/EntityName";

export interface IRoleService extends ICRUDService<Role> {
}

export class RoleService extends CRUDService<Role> implements IRoleService {
  constructor(dbConnection: PrismaClient) {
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
