import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";

export interface IPermissionController extends ICRUDController<Permission, CreatePermissionDto, UpdatePermissionDto> {

}