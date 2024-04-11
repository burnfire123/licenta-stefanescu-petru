import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Entity } from "../../generics/domain/entity.interface";
import { Role } from "../../roles/entities/role.entity";
import { User } from "../../users/entities/user.entity";

@Schema({
	timestamps: true,
})
export class UserRole implements Entity {
	id: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Role",
	})
	role: Role;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
	})
	user: User;
}

export type UserRoleDocument = mongoose.HydratedDocument<UserRole>;
export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
