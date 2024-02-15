import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";
import { Publication, PublicationDocument } from "../publication";
import { RejectedContent } from "../rejectedcontent";
import { TargetOccurrence } from "../target/targetoccurrence";
import { TrainData } from "../traindata";

@Schema({
  timestamps: true,
})
export class Article {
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
