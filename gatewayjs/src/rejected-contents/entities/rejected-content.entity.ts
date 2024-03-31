import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";
import { ArticleDocument } from "../../articles/entities/article.entity";
import { ContentFilterDocument } from "../../content-filters/entities/content-filter.entity";

@Schema({
	timestamps: true,
})
export class RejectedContent implements Entity {
	id: string;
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
	rejectionRule: ContentFilterDocument;
}

export type RejectedContentDocument =
	mongoose.HydratedDocument<RejectedContent>;
export const RejectedContentSchema =
	SchemaFactory.createForClass(RejectedContent);
