import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";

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
	publication: PublicationDocument;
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
