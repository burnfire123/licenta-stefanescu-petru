import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRolePermissionDto } from "../dto/create-role-permission.dto";
import { UpdateRolePermissionDto } from "../dto/update-role-permission.dto";
import { RolePermission, RolePermissionDocument } from "../entities/role-permission.entity";
import { IRolePermissionRepository } from "./interfaces/role-permission.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

export class RolePermissionRepository extends MongoRepository<RolePermission, RolePermissionDocument, CreateRolePermissionDto, UpdateRolePermissionDto> implements IRolePermissionRepository {
	constructor(@InjectModel(RolePermission.name) rolePermissionModel: Model<RolePermission>) {
		super(rolePermissionModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, RolePermission> & RolePermission & { _id: Types.ObjectId; }): RolePermission {
		return {
			id: document.id,
			active: document.active,
			role: document.role,
			permission: document.permission,
		}
	}
	async create(data: CreateRolePermissionDto): Promise<RolePermission> {
		const result = await this.model.create({
			active: data.active,
			permission: data.permissionId,
			role: data.roleId,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateRolePermissionDto): Promise<RolePermission> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				permission: data.permissionId,
				role: data.roleId,
			}
		});
		return this.getEntityFromDocument(result);
	}
}