import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { CrawlerDocument } from "../crawler";
import { PublicationDocument } from "../publication";

@Schema({
	timestamps: true,
})
export class PublicationCrawler {
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Publication",
	})
	publication: PublicationDocument;
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "Crawler",
	})
	crawler: CrawlerDocument;
}
export type PublicationCrawlerDocument = mongoose.HydratedDocument<PublicationCrawler>;
export const PublicationCrawlerSchema =
	SchemaFactory.createForClass(PublicationCrawler);
