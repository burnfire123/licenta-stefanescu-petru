import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../entities/permission.entity";
import { IPermissionRepository } from "./interfaces/permission.repository.interface";
import { Model } from "mongoose";

export class PermissionRepository implements IPermissionRepository {
	constructor(@InjectModel(Permission.name) private permissionModel: Model<Permission>) { }
	getEntityFromDocument(document: Document<unknown, {}, Permission> & Permission & { _id: Types.ObjectId; }): Permission {
		return {
			id: document.id,
			active: document.active,
			name: document.name,
			roleAssignments: document.roleAssignments,
		}
	}
	async create(data: CreatePermissionDto): Promise<Permission> {
		const result = await this.permissionModel.create({
			active: data.active,
			name: data.name
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdatePermissionDto): Promise<Permission> {
		const result = await this.permissionModel.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				name: data.name,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<Permission> {
		const result = await this.permissionModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<Permission[]> {
		const result = await this.permissionModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<Permission> {
		const result = await this.permissionModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}