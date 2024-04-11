import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Publication } from "../../publications/entities/publication.entity";
import { User } from "../../users/entities/user.entity";
import { Entity } from "../../generics/domain/entity.interface";

@Schema({
	timestamps: true,
})
export class Crawler implements Entity {
	id: string;
	@Prop({
		required: true,
	})
	type: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		default: {},
		type: {},
	})
	configs: object;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
	})
	user: User;
}

export type CrawlerDocument = mongoose.HydratedDocument<Crawler>;
export const CrawlerSchema = SchemaFactory.createForClass(Crawler);
