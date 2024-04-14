import { Inject } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "./interfaces/role-permission.repository.interface";

export class RolePermissionRepository
	implements IRolePermissionRepository {
	constructor(
		@Inject(DatabaseService)
		private readonly databaseService: DatabaseService,
	) {
	}
	findById(id: string): Promise<RolePermission> {
		return this.databaseService.rolePermission.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<RolePermission[]> {
		return this.databaseService.rolePermission.findMany();
	}
	delete(id: string): Promise<RolePermission> {
		return this.databaseService.rolePermission.delete({
			where: {
				id
			}
		});
	}
	async create(data: CreateRolePermissionDto): Promise<RolePermission> {
		const result = await this.databaseService.rolePermission.create({
			data: {
				active: data.active,
				permissionId: data.permissionId,
				roleId: data.roleId,
			},
		});
		return result;
	}
	async update(
		id: string,
		data: UpdateRolePermissionDto,
	): Promise<RolePermission> {
		const result = await this.databaseService.rolePermission.update({
			where: {
				id
			},
			data: {
				active: data.active,
				permissionId: data.permissionId,
				roleId: data.roleId,
			},
		});
		return result;
	}
}
