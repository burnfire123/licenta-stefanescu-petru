import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Role } from "src/src/roles/entities/role.entity";
import { User } from "src/src/users/entities/user.entity";

@Schema({
	timestamps: true,
})
export class UserRole {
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
