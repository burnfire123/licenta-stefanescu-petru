import { Inject, Injectable } from "@nestjs/common";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import CRUDService from "../../generics/services/crud.service";
import { Permission } from "../../permissions/entities/permission.entity";
import { IPermissionRepository } from "../../permissions/repositories/interfaces/permission.repository.interface";
import { PermissionRepository } from "../../permissions/repositories/permission.repository";
import { Role } from "../../roles/entities/role.entity";
import { IRoleRepository } from "../../roles/repositories/interfaces/role.repository.interface";
import { RoleRepository } from "../../roles/repositories/role.repository";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { rolePermissionJoiSchema } from "../dto/role-permission.joischema";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { CreateRolePermissionOperation } from "../operations/create-role-permission.operation";
import { UpdateRolePermissionOperation } from "../operations/update-role-permission.operation";
import { IRolePermissionRepository } from "../repositories/interfaces/role-permission.repository.interface";
import { RolePermissionRepository } from "../repositories/role-permission.repository";
import { IRolePermissionService } from "./role-permission.service.interface";

@Injectable()
export class RolePermissionService
	extends CRUDService<RolePermission, CreateRolePermissionDto, UpdateRolePermissionDto>
	implements IRolePermissionService {
	constructor(
		@Inject(RolePermissionRepository)
		rolePermissionRepository: IRolePermissionRepository,
		@Inject(RoleRepository)
		roleRepository: IRoleRepository,
		@Inject(PermissionRepository)
		permissionRepository: IPermissionRepository,
	) {
		super(rolePermissionRepository, rolePermissionJoiSchema);
		this.createOperation = new CreateRolePermissionOperation(rolePermissionRepository, roleRepository, permissionRepository);
		this.updateOperation = new UpdateRolePermissionOperation(rolePermissionRepository, roleRepository, permissionRepository);
	}
	updateOperation: UpdateRolePermissionOperation;

	create(data: CreateRolePermissionDto): Promise<RolePermission> {
		return this.createOperation.execute(data);
	}

	update(
		id: string,
		data: UpdateRolePermissionDto,
	): Promise<RolePermission> {
		return this.updateOperation.execute({
			...data,
			id
		});
	}
}
