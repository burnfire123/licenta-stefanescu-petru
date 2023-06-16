import { IService, EntityName, Service } from "./Service";
import IValidatorConstraints from "../models/IValidatorConstraints";
import { Permission } from "@prisma/client";
import { Express } from "express";

export interface IPermissionService extends IService<Permission> {
}


export class PermissionService extends Service<Permission> implements IPermissionService {
    entityName: EntityName = "permission";
    constraints: IValidatorConstraints = {
        name: {
            presence: true,
            type: "string"
        }
    };
    includedChildren: { [key: string]: boolean; } = {
        rolePermission: true
    };
    mapHTTPRoutes(app: Express): void {
        super.mapHTTPRoutes(app);
    }
}