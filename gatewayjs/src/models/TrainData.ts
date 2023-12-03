import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Article } from "./Article";

@Schema({
  timestamps: true,
  minimize: false,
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
    default: {},
    type: mongoose.Schema.Types.Mixed,
  })
  labels: { [key: string]: number };
}

export const TrainDataSchema = SchemaFactory.createForClass(TrainData);
