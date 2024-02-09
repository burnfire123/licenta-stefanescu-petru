import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { UserPassword } from "./UserPassword";
import { UserStatus } from "./UserStatus";
import * as mongoose from "mongoose";
import { Crawler } from "../crawler";
import { Learner } from "../learner";
import { UserRole } from "../userrole";

@Schema({
	timestamps: true,
})
export class User {
	@Prop({
		required: true,
	})
	firstName: string;
	@Prop({
		required: true,
	})
	lastName: string;
	@Prop({
		required: true,
		unique: true,
	})
	username: string;
	@Prop({
		required: true,
		default: "active",
		enum: ["active", "disabled"],
	})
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
	crawlers?: Crawler[];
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
	learners?: Learner[];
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
	roleAssignments: UserRole[];
}

export type UserDocument = mongoose.HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
