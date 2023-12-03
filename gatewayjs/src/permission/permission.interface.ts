import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Permission } from "../models/Authorization";

export interface IPermissionService extends ICRUDService<Permission> {}
