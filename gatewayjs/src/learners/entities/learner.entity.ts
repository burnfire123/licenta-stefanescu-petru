import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { User } from "../../users/entities/user.entity";
import { Entity } from "../../generics/domain/entity.interface";
import { LearnerStatus } from "./learner-status.entity";

@Schema({
	timestamps: true,
})
export class Learner implements Entity {
	id: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
	})
	user: User;
	@Prop({
		required: true,
		default: "offline",
		enum: [
			"offline",
			"idle",
			"waiting_train_data",
			"training",
			"finding_targets",
		],
	})
	status: LearnerStatus;
	@Prop({
		required: true,
		default: {},
		type: {},
	})
	configs: object;
}

export type LearnerDocument = mongoose.HydratedDocument<Learner>;
export const LearnerSchema = SchemaFactory.createForClass(Learner);
