import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Entity } from "src/src/generics/domain/entity.interface";

@Schema({
  timestamps: true,
})
export class Crawler implements Entity {
  id: string;
  @Prop({
    required: true,
  })
  type: string;
  @Prop({
    required: true,
    default: true,
  })
  active: boolean;
  // @Prop({
  // 	required: true,
  // 	default: [],
  // 	type: [
  // 		{
  // 			type: mongoose.Schema.Types.ObjectId,
  // 			ref: "PublicationCrawler",
  // 		},
  // 	],
  // })
  // publicationCrawlers: PublicationCrawlerDocument[];
  // publications: PublicationDocument[];
  @Prop({
    required: true,
    default: {},
    type: {},
  })
  configs: object;
  @Prop({
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  })
  user: UserDocument;
}

export type CrawlerDocument = mongoose.HydratedDocument<Crawler>;
export const CrawlerSchema = SchemaFactory.createForClass(Crawler);
