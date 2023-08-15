import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Role } from "src/models/Authorization";

export interface IRoleService extends ICRUDService<Role> {}
