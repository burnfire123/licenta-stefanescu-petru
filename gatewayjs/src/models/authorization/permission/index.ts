import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { RolePermission } from "../rolepermission";

@Schema({
	timestamps: true,
})
export class Permission {
	@Prop({
		required: true,
	})
	name: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		default: [],
		type: [{ type: mongoose.Schema.Types.ObjectId, ref: "RolePermission" }],
	})
	roleAssignments: RolePermission[];
}

export type PermissionDocument = mongoose.HydratedDocument<Permission>;
export const PermissionSchema = SchemaFactory.createForClass(Permission);