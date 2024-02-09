import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Role } from "../authorization/role";
import { User } from "../user";

@Schema({
	timestamps: true,
})
export class UserRole {
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	roleId?: string;
	userId?: string;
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
