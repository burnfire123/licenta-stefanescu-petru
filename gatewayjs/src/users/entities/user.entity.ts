import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { UserPassword } from "./user-password.entity";
import { UserStatus } from "./user-status.entity";
import mongoose from "mongoose";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { Learner } from "../../learners/entities/learner.entity";
import { Entity } from "../../generics/domain/entity.interface";
import { UserRole } from "../../user-roles/entities/user-role.entity";

@Schema({
	timestamps: true,
})
export class User implements Entity {
	id: string;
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
	roleAssignments: UserRole[];
}

export type UserDocument = mongoose.HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
