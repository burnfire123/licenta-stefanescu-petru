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
  })
  labels: TrainDataLabel[];
}

export const TrainDataSchema = SchemaFactory.createForClass(TrainData);

// export const TrainDataSchema = new mongoose.Schema(
//   {
//     sourceArticle: {
//       type: mongoose.SchemaTypes.ObjectId,
//       ref: "article",
//       required: true,
//     },
//     paragraph: {
//       type: String,
//       required: true,
//     },
//     labels: {
//       type: [
//         {
//           name: { type: String, required: true },
//           value: { type: Number, required: true },
//         },
//       ],
//       required: true,
//     },
//   },
//   { timestamps: true },
// );

// export const TrainDataModel = mongoose.model("trainData", TrainDataSchema);
