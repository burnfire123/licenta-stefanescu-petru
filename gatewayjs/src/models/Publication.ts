import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { Document } from "mongoose";
import { Article } from "./Article";
import { Crawler } from "./Crawler";
import { PublicationCrawler } from "./PublicationCrawler";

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
    type: mongoose.Schema.Types.ObjectId,
    ref: PublicationCrawler.name,
  })
  publicationCrawler: PublicationCrawler;
  crawler: Crawler;
  crawlerId?: string;
}

export const PublicationSchema = SchemaFactory.createForClass(Publication);
