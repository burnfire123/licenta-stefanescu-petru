import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { RejectedContentDocument } from "../rejectedcontent";

export enum ContentFilterRuleType {
	exact = "exact",
	regex = "regex",
}

export enum ContentFilterRuleMatchAction {
	delete = "delete",
	reject = "reject",
}

@Schema({
	timestamps: true,
})
export class ContentFilterRule {
	@Prop()
	name?: string;
	@Prop({
		type: String,
		enum: ["exact", "regex"],
		required: true,
	})
	type: ContentFilterRuleType;
	@Prop({
		required: true,
	})
	value: string;
	@Prop({
		type: String,
		required: true,
		enum: ["delete", "reject"],
	})
	matchAction: ContentFilterRuleMatchAction;
	@Prop({
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "RejectedContent",
			},
		],
		default: [],
	})
	rejectedContent: RejectedContentDocument[];
}

export type ContentFilterRuleDocument = mongoose.HydratedDocument<ContentFilterRule>;
export const ContentFilterRuleSchema =
	SchemaFactory.createForClass(ContentFilterRule);

