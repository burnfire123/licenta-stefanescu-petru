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
  trainingData?: TrainData[];
}

export const ArticleSchema = SchemaFactory.createForClass(Article);

// export const ArticleSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     description: { type: String },
//     content: { type: [String], required: true },
//     url: { type: String, required: true },
//     publication: {
//       type: mongoose.SchemaTypes.ObjectId,
//       ref: "publication",
//       required: true,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );
