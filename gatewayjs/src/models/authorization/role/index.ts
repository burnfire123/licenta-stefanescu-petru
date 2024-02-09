import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { UserRole } from "../../userrole";
import { RolePermission } from "../rolepermission";

@Schema({
	timestamps: true,
})
export class Role {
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