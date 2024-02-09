import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { ArticleDocument } from "../article";
import { ContentFilterRuleDocument } from "../contentfilter";

@Schema({
	timestamps: true,
})
export class RejectedContent {
	@Prop({
		required: true,
	})
	content: string;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Article",
	})
	article: ArticleDocument;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "ContentFilterRule",
	})
	rejectionRule: ContentFilterRuleDocument;
	articleId?: mongoose.ObjectId;
}

export type RejectedContentDocument = mongoose.HydratedDocument<RejectedContent>;
export const RejectedContentSchema =
	SchemaFactory.createForClass(RejectedContent);
