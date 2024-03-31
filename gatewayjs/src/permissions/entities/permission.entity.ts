import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";

@Schema({
	timestamps: true,
})
export class Permission implements Entity {
	id: string;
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
