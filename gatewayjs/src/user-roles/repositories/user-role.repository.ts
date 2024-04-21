import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateUserRoleDto } from "../dto/create-user-role.dto";
import { UpdateUserRoleDto } from "../dto/update-user-role.dto";
import { UserRole } from "../entities/user-role.entity";
import { IUserRoleRepository } from "./interfaces/user-role.repository.interface";

@Injectable()
export class UserRoleRepository implements IUserRoleRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {

	}
	create(data: CreateUserRoleDto): Promise<UserRole> {
		return this.databaseService.userRole.create({
			data
		});
	}
	update(id: string, data: UpdateUserRoleDto): Promise<UserRole> {
		return this.databaseService.userRole.update({
			where: {
				id
			},
			data,
		})
	}
	findById(id: string): Promise<UserRole> {
		return this.databaseService.userRole.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<UserRole[]> {
		return this.databaseService.userRole.findMany();
	}
	delete(id: string): Promise<UserRole> {
		return this.databaseService.userRole.delete({
			where: {
				id
			}
		});
	}
	async getUsersRoleAndPermissionNames(userId: string): Promise<{ roles: Set<string>; permissions: Set<string>; }> {
		const results = await this.databaseService.userRole.findMany({
			where: {
				userId
			},
			select: {
				role: {
					select: {
						name: true,
						permissionAssignments: {
							select: {
								permission: {
									select: {
										name: true
									}
								},
							}
						}
					}
				}
			}
		});
		if (!results) {
			throw new NotFoundException({
				entity: "user",
				id: userId,
			});
		}
		const roles = new Set<string>();
		const permissions = new Set<string>();
		for (const result of results) {
			roles.add(result.role.name);
			for (const permissionAssignments of result.role.permissionAssignments) {
				permissions.add(permissionAssignments.permission.name);
			}
		}
		return {
			roles,
			permissions
		}
	}

}