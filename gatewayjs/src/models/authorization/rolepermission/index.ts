import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Permission } from "../permission";
import { Role } from "../role";

@Schema({
	timestamps: true,
})
export class RolePermission extends Document {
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
	permission: Permission;
	@Prop({
		required: true,
		ref: "Role",
		type: mongoose.Schema.Types.ObjectId,
	})
	role: Role;
	roleId?: string;
	permissionId?: string;
}

export type RolePermissionDocument = mongoose.HydratedDocument<RolePermission>;
export const RolePermissionSchema =
	SchemaFactory.createForClass(RolePermission);
