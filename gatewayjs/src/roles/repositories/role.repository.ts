import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";
import { IRoleRepository } from "./interfaces/role.repository.interface";
import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";

@Injectable()
export class RoleRepository
	implements IRoleRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {
	}
	create(data: CreateRoleDto): Promise<Role> {
		return this.databaseService.role.create({
			data: {
				active: data.active,
				name: data.name,
			},
			include: {
				permissionAssignments: true,
			}
		});
	}
	update(id: string, data: UpdateRoleDto): Promise<Role> {
		return this.databaseService.role.update({
			where: {
				id
			},
			data: {
				active: data.active,
				name: data.name,
			},
			include: {
				permissionAssignments: true,
			}
		});
	}
	findById(id: string): Promise<Role> {
		return this.databaseService.role.findFirst({
			where: {
				id
			},
			include: {
				permissionAssignments: true,
			}
		});
	}
	getAll(): Promise<Role[]> {
		return this.databaseService.role.findMany({
			include: {
				permissionAssignments: true,
			}
		});
	}
	delete(id: string): Promise<Role> {
		return this.databaseService.role.delete({
			where: {
				id
			},
			include: {
				permissionAssignments: true,
			}
		});
	}
}
