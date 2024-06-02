import { Inject, Injectable } from "@nestjs/common";
import CRUDService from "../../generics/services/crud.service";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { permissionJoiSchema } from "../schemas/joi/permission.joi.schema";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";
import { IPermissionRepository } from "../repositories/interfaces/permission.repository.interface";
import { PermissionRepository } from "../repositories/permission.repository";
import { IPermissionService } from "./permission.service.interface";

@Injectable()
export class PermissionsService extends CRUDService<Permission, CreatePermissionDto, UpdatePermissionDto> implements IPermissionService {
	constructor(
		@Inject(PermissionRepository) permissionRepository: IPermissionRepository
	) {
		super(permissionRepository, permissionJoiSchema);
	}
}
