import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import {
	Permission,
	PermissionDocument,
} from "../../models/authorization/permission";
import { PermissionDTO } from "../../models/authorization/permission/dto";

export interface IPermissionService
	extends ICRUDService<Permission, PermissionDocument, PermissionDTO> {}
