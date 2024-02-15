import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { PermissionDocument } from "../permission";
import { RoleDocument } from "../role";

@Schema({
	timestamps: true,
})
export class RolePermission {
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
	role: RoleDocument;
}

export type RolePermissionDocument = mongoose.HydratedDocument<RolePermission>;
export const RolePermissionSchema =
	SchemaFactory.createForClass(RolePermission);
