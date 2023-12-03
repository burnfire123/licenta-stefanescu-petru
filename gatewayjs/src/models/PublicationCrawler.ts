import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types, Document } from "mongoose";
import { Crawler } from "./Crawler";
import { Publication } from "./Publication";

@Schema({
  timestamps: true,
})
export class PublicationCrawler extends Document {
  @Prop({
    required: true,
    type: Types.ObjectId,
    ref: "Publication",
  })
  publication: Publication;
  @Prop({
    required: true,
    type: Types.ObjectId,
    ref: "Crawler",
  })
  crawler: Crawler;
}
export const PublicationCrawlerSchema =
  SchemaFactory.createForClass(PublicationCrawler);
