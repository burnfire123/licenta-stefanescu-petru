import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { Permission, PermissionDocument } from "../../entities/permission.entity";
import { CreatePermissionDto } from "../../dto/create-permission.dto";
import { UpdatePermissionDto } from "../../dto/update-permission.dto";

export interface IPermissionRepository extends IMongoRepository<Permission, PermissionDocument, CreatePermissionDto, UpdatePermissionDto> {

}