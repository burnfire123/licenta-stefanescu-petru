import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Role, RoleDocument } from "../models/authorization/role";
import { RoleDTO } from "../models/authorization/role/dto";

export interface IRoleService extends ICRUDService<Role, RoleDocument, RoleDTO> {}
