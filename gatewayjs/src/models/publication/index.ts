import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { Article } from "../article";
import { Crawler } from "../crawler";
import { PublicationCrawler } from "../publicationcrawler";

@Schema({
	timestamps: true,
})
export class Publication {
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

export type PublicationDocument = mongoose.HydratedDocument<Publication>;
export const PublicationSchema = SchemaFactory.createForClass(Publication);
