import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Article } from "../../articles/entities/article.entity";
import { Target } from "../../targets/entities/target.entity";

@Schema({
	timestamps: true,
})
export class TargetOccurrence {
	@Prop({
		type: mongoose.Schema.Types.ObjectId,
		required: true,
		ref: "Target",
	})
	target: Target;
	@Prop({
		type: mongoose.Schema.Types.ObjectId,
		required: true,
		ref: "Article",
	})
	article: Article;
}

export const TargetOccurrenceSchema =
	SchemaFactory.createForClass(TargetOccurrence);
