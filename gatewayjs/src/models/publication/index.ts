import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { ArticleDocument } from "../article";
import { CrawlerDocument } from "../crawler";
import { PublicationCrawler, PublicationCrawlerDocument } from "../publicationcrawler";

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
	articles: ArticleDocument[];
	@Prop({
		type: mongoose.Schema.Types.ObjectId,
		ref: PublicationCrawler.name,
	})
	publicationCrawler: PublicationCrawlerDocument;
	crawler: CrawlerDocument;
	crawlerId?: string;
}

export type PublicationDocument = mongoose.HydratedDocument<Publication>;
export const PublicationSchema = SchemaFactory.createForClass(Publication);
