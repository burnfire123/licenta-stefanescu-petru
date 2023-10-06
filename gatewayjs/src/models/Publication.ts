import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Article } from "./Article";
import { Crawler } from "./Crawler";

@Schema({
  timestamps: true,
})
export class Publication extends Document {
  @Prop({
    required: true,
  })
  name: string;
  @Prop()
  description?: string;
  @Prop({
    required: true,
  })
  url: string;
  @Prop({
    required: true,
    default: [],
    type: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Article",
      },
    ],
  })
  articles: Article[];
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "Crawler",
  })
  crawler: Crawler;
  crawlerId?: string;
}

export const PublicationSchema = SchemaFactory.createForClass(Publication);

// export const PublicationSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     description: { type: String },
//     url: { type: String, required: true },
//     crawler: { type: mongoose.SchemaTypes.ObjectId, required: true },
//   },
//   {
//     timestamps: true,
//   },
// );

// export const PublicationModel = mongoose.model(
//   "publication",
//   PublicationSchema,
// );
