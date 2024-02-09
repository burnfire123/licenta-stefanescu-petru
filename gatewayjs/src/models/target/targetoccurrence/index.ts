import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Target } from "..";
import { Article } from "../../article";

@Schema({
	timestamps: true,
})
export class TargetOccurrence extends Document {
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
	targetId?: string;
	articleId?: string;
}

export const TargetOccurrenceSchema =
	SchemaFactory.createForClass(TargetOccurrence);