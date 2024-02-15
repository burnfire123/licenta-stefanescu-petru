import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { UserPassword } from "./UserPassword";
import { UserStatus } from "./UserStatus";
import * as mongoose from "mongoose";
import { Crawler } from "../crawler";
import { Learner } from "../learner";
import { UserRole } from "../userrole";
import { Expose } from "class-transformer";

@Schema({
	timestamps: true,
})
export class User {
	@Prop({
		required: true,
	})
	@Expose()
	firstName: string;
	@Prop({
		required: true,
	})
	@Expose()
	lastName: string;
	@Prop({
		required: true,
		unique: true,
	})
	@Expose()
	username: string;
	@Prop({
		required: true,
		default: "active",
		enum: ["active", "disabled"],
	})
	@Expose()
	status: UserStatus;
	@Prop({
		required: true,
		default: [],
	})
	passwords: UserPassword[];
	@Prop({
		required: true,
		default: [],
		type: [
			{
				type: mongoose.Schema.ObjectId,
				ref: "Crawler",
			},
		],
	})
	@Expose()
	crawlers: Crawler[];
	@Prop({
		required: true,
		default: [],
		type: [
			{
				type: mongoose.Schema.ObjectId,
				ref: "Learner",
			},
		],
	})
	@Expose()
	learners: Learner[];
	@Prop({
		required: true,
		default: [],
		type: [
			{
				type: mongoose.Schema.ObjectId,
				ref: "UserRole",
			},
		],
	})
	@Expose()
	roleAssignments: UserRole[];
}

export type UserDocument = mongoose.HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
