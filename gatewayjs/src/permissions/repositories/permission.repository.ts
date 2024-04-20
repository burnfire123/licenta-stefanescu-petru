import { Permission } from "../entities/permission.entity";
import { IPermissionRepository } from "./interfaces/permission.repository.interface";
import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";

@Injectable()
export class PermissionRepository
	implements IPermissionRepository {
	constructor(
		@Inject(DatabaseService) private readonly databaseService: DatabaseService
	) {
	}
	create(data: CreatePermissionDto): Promise<Permission> {
		return this.databaseService.permission.create({
			data: {
				name: data.name,
				active: data.active,
			},
			include: {
				RolePermission: true,
			}
		});
	}
	update(id: string, data: UpdatePermissionDto): Promise<Permission> {
		return this.databaseService.permission.update({
			where: {
				id
			},
			data: {
				name: data.name,
				active: data.active,
			},
			include: {
				RolePermission: true,
			}
		});
	}
	findById(id: string): Promise<Permission> {
		return this.databaseService.permission.findFirst({
			where: {
				id
			},
			include: {
				RolePermission: true,
			}
		});
	}
	getAll(): Promise<Permission[]> {
		return this.databaseService.permission.findMany({
			include: {
				RolePermission: true,
			}
		});
	}
	delete(id: string): Promise<Permission> {
		return this.databaseService.permission.delete({
			where: {
				id
			},
			include: {
				RolePermission: true,
			}
		});
	}
}
