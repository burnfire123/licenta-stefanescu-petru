import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { RoleDocument } from "../authorization/role";
import { UserDocument } from "../user";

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
	role: RoleDocument;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
	})
	user: UserDocument;
}

export type UserRoleDocument = mongoose.HydratedDocument<UserRole>;
export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
