import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role } from "../entities/role.entity";
import { IRoleRepository } from "./interfaces/role.repository.interface";
import { Model } from "mongoose";

export class RoleRepository implements IRoleRepository {
	constructor(@InjectModel(Role.name) private roleModel: Model<Role>) { }
	getEntityFromDocument(document: Document<unknown, {}, Role> & Role & { _id: Types.ObjectId; }): Role {
		return {
			id: document.id,
			active: document.active,
			name: document.name,
			permissionAssignments: document.permissionAssignments,
			users: document.users,
		}
	}
	async create(data: CreateRoleDto): Promise<Role> {
		const result = await this.roleModel.create({
			active: data.active,
			name: data.name
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateRoleDto): Promise<Role> {
		const result = await this.roleModel.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				name: data.name,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<Role> {
		const result = await this.roleModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<Role[]> {
		const result = await this.roleModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<Role> {
		const result = await this.roleModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}