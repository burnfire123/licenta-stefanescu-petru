import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Publication } from "../../publications/entities/publication.entity";
import { TargetOccurrence } from "../../target-occurrences/entities/target-occurrence.entity";
import { Entity } from "../../generics/domain/entity.interface";
import { RejectedContent } from "../../rejected-contents/entities/rejected-content.entity";
import { TrainData } from "../../train-datas/entities/train-data.entity";

@Schema({
	timestamps: true,
})
export class Article implements Entity {
	id: string;
	@Prop({
		required: true,
	})
	name: string;
	@Prop()
	description?: string;
	@Prop({
		required: true,
		default: [],
	})
	content: string[];
	@Prop({
		required: true,
	})
	url: string;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Publication",
	})
	publication: Publication;
	occurrences?: TargetOccurrence[];
	@Prop({
		required: true,
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "RejectedContent",
			},
		],
		default: [],
	})
	rejectedContent: RejectedContent[];
	@Prop({
		required: true,
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: TrainData.name,
			},
		],
		default: [],
	})
	trainingData: TrainData[];
}

export type ArticleDocument = HydratedDocument<Article>;
export const ArticleSchema = SchemaFactory.createForClass(Article);
