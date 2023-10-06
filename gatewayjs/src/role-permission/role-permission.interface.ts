import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { RolePermission } from "../models/Authorization";

export interface IRolePermissionService extends ICRUDService<RolePermission> {}
