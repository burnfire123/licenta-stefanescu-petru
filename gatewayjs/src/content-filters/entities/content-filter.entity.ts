import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ContentFilterMatchAction } from "./content-filter-match-action.entity";
import { ContentFilterType } from "./content-filter-type.entity";
import { Entity } from "../../generics/domain/entity.interface";
import mongoose from "mongoose";
import { RejectedContent } from "../../rejected-contents/entities/rejected-content.entity";

@Schema({
	timestamps: true,
})
export class ContentFilter implements Entity {
	id: string;
	@Prop()
	name?: string;
	@Prop({
		type: String,
		enum: ["exact", "regex"],
		required: true,
	})
	type: ContentFilterType;
	@Prop({
		required: true,
	})
	value: string;
	@Prop({
		type: String,
		required: true,
		enum: ["delete", "reject"],
	})
	matchAction: ContentFilterMatchAction;
	@Prop({
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "RejectedContent",
			},
		],
		default: [],
	})
	rejectedContent: RejectedContent[];
}

export type ContentFilterDocument = mongoose.HydratedDocument<ContentFilter>;
export const ContentFilterSchema = SchemaFactory.createForClass(ContentFilter);
