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
			}
		});
	}
	findById(id: string): Promise<Role> {
		return this.databaseService.role.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<Role[]> {
		return this.databaseService.role.findMany();
	}
	delete(id: string): Promise<Role> {
		return this.databaseService.role.delete({
			where: {
				id
			}
		});
	}
}
