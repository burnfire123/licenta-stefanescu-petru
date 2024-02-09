import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Crawler } from "../crawler";
import { Publication } from "../publication";

@Schema({
	timestamps: true,
})
export class PublicationCrawler {
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Publication",
	})
	publication: Publication;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Crawler",
	})
	crawler: Crawler;
}
export type PublicationCrawlerDocument = mongoose.HydratedDocument<PublicationCrawler>;
export const PublicationCrawlerSchema =
	SchemaFactory.createForClass(PublicationCrawler);
