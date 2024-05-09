import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "./interfaces/role-permission.repository.interface";

@Injectable()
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
			},
			include: {
				permission: true,
				role: true,
			}
		});
	}
	getAll(): Promise<RolePermission[]> {
		return this.databaseService.rolePermission.findMany({
			include: {
				role: true,
				permission: true,
			}
		});
	}
	delete(id: string): Promise<RolePermission> {
		return this.databaseService.rolePermission.delete({
			where: {
				id
			},
			include: {
				role: true,
				permission: true,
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
			include: {
				role: true,
				permission: true,
			}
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
			include: {
				role: true,
				permission: true,
			}
		});
		return result;
	}
}
