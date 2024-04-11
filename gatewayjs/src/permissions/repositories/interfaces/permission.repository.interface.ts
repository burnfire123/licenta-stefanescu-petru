import { Permission } from "../../entities/permission.entity";
import { CreatePermissionDto } from "../../dto/create-permission.dto";
import { UpdatePermissionDto } from "../../dto/update-permission.dto";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";

export interface IPermissionRepository
	extends ICRUDRepository<
		Permission,
		CreatePermissionDto,
		UpdatePermissionDto
	> { }
