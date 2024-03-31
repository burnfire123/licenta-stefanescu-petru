import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission, PermissionDocument } from "../entities/permission.entity";
import { IPermissionRepository } from "./interfaces/permission.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongorepository";

export class PermissionRepository extends MongoRepository<Permission, PermissionDocument, CreatePermissionDto, UpdatePermissionDto> implements IPermissionRepository {
	constructor(@InjectModel(Permission.name) permissionModel: Model<Permission>) {
		super(permissionModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, Permission> & Permission & { _id: Types.ObjectId; }): Permission {
		return {
			id: document.id,
			active: document.active,
			name: document.name,
			roleAssignments: document.roleAssignments,
		}
	}
}