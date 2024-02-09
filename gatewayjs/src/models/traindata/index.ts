import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Article } from "../article";
import * as mongoose from "mongoose";

@Schema({
	timestamps: true,
	minimize: false,
})
export class TrainData {
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Article",
	})
	sourceArticle?: Article;
	articleId?: string;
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

export const TrainDataDocument = mongoose.HydratedDocument<TrainData>;
export const TrainDataSchema = SchemaFactory.createForClass(TrainData);