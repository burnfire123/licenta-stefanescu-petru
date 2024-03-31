import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "./interfaces/role-permission.repository.interface";
import { Model } from "mongoose";

export class RolePermissionRepository implements IRolePermissionRepository {
	constructor(@InjectModel(RolePermission.name) private rolePermissionModel: Model<RolePermission>) { }
	getEntityFromDocument(document: Document<unknown, {}, RolePermission> & RolePermission & { _id: Types.ObjectId; }): RolePermission {
		return {
			id: document.id,
			active: document.active,
			role: document.role,
			permission: document.permission,
		}
	}
	async create(data: CreateRolePermissionDto): Promise<RolePermission> {
		const result = await this.rolePermissionModel.create({
			active: data.active,
			permission: data.permissionId,
			role: data.roleId,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateRolePermissionDto): Promise<RolePermission> {
		const result = await this.rolePermissionModel.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				permission: data.permissionId,
				role: data.roleId,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<RolePermission> {
		const result = await this.rolePermissionModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<RolePermission[]> {
		const result = await this.rolePermissionModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<RolePermission> {
		const result = await this.rolePermissionModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}