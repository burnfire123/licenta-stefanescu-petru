import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Permission } from "src/models/Authorization";

export interface IPermissionService extends ICRUDService<Permission> {}
