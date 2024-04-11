import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Entity } from "../../generics/domain/entity.interface";
import mongoose from "mongoose";
import { PermissionDocument } from "../../permissions/entities/permission.entity";
import { Role } from "../../roles/entities/role.entity";

@Schema({
	timestamps: true,
})
export class RolePermission implements Entity {
	id: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		ref: "Permission",
		type: mongoose.Schema.Types.ObjectId,
	})
	permission: PermissionDocument;
	@Prop({
		required: true,
		ref: "Role",
		type: mongoose.Schema.Types.ObjectId,
	})
	role: Role;
}

export type RolePermissionDocument = mongoose.HydratedDocument<RolePermission>;
export const RolePermissionSchema =
	SchemaFactory.createForClass(RolePermission);
