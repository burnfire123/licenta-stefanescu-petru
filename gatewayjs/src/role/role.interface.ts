import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Role } from "../models/Authorization";

export interface IRoleService extends ICRUDService<Role> {}
