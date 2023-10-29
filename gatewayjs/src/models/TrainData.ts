import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Article } from "./Article";

export interface TrainDataLabel {
  name: string;
  value: number;
}

@Schema({
  timestamps: true,
})
export class TrainData extends Document {
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "Article",
  })
  sourceArticle?: Article;
  articleId?: string;
  @Prop({
    required: true,
  })
  paragraph: string;
  @Prop({
    required: true,
    default: [],
  })
  labels: TrainDataLabel[];
}

export const TrainDataSchema = SchemaFactory.createForClass(TrainData);
