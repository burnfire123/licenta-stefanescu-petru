import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { UserRole } from "../../user-roles/entities/user-role.entity";
import { Entity } from "../../generics/domain/entity.interface";
import { RolePermission } from "../../role-permissions/entities/role-permission.entity";

@Schema({
	timestamps: true,
})
export class Role implements Entity {
	id: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
	})
	name: string;
	@Prop({
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "RolePermission",
			},
		],
		required: true,
		default: [],
	})
	permissionAssignments: RolePermission[];
	@Prop({
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "UserRole",
			},
		],
		required: true,
		default: [],
	})
	users: UserRole[];
}

export type RoleDocument = mongoose.HydratedDocument<Role>;
export const RoleSchema = SchemaFactory.createForClass(Role);
