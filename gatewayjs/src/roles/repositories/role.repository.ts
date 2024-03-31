import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRoleDto } from "../dto/create-role.dto";
import { UpdateRoleDto } from "../dto/update-role.dto";
import { Role, RoleDocument } from "../entities/role.entity";
import { IRoleRepository } from "./interfaces/role.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

export class RoleRepository extends MongoRepository<Role, RoleDocument, CreateRoleDto, UpdateRoleDto> implements IRoleRepository {
	constructor(@InjectModel(Role.name) roleModel: Model<Role>) {
		super(roleModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, Role> & Role & { _id: Types.ObjectId; }): Role {
		return {
			id: document.id,
			active: document.active,
			name: document.name,
			permissionAssignments: document.permissionAssignments,
			users: document.users,
		}
	}
}