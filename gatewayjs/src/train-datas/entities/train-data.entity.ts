import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";
import { Article } from "../../articles/entities/article.entity";

@Schema({
	timestamps: true,
	minimize: false,
})
export class TrainData implements Entity {
	id: string;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Article",
	})
	sourceArticle?: Article;
	@Prop({
		required: true,
	})
	paragraph: string;
	@Prop({
		required: true,
		default: {},
		type: mongoose.Schema.Types.Mixed,
	})
	labels: { [key: string]: number };
}

export type TrainDataDocument = mongoose.HydratedDocument<TrainData>;
export const TrainDataSchema = SchemaFactory.createForClass(TrainData);
