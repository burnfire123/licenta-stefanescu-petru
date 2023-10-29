import { Publication } from "./Publication";
import { TargetOccurrence } from "./Target";
import { RejectedContent } from "./ContentFilter";
import { TrainData } from "./TrainData";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";

@Schema({
  timestamps: true,
})
export class Article extends Document {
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
  publication?: Publication;
  publicationId?: string;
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
  rejectedContent?: RejectedContent[];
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
  trainingData?: TrainData[];
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
