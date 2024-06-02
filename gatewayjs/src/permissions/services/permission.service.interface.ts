import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";

export interface IPermissionService extends ICRUDService<Permission, CreatePermissionDto, UpdatePermissionDto> {

}