import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { RolePermission, RolePermissionDocument } from "../models/authorization/rolepermission";
import { RolePermissionDTO } from "../models/authorization/rolepermission/dto";

export interface IRolePermissionService extends ICRUDService<RolePermission, RolePermissionDocument, RolePermissionDTO> {}
