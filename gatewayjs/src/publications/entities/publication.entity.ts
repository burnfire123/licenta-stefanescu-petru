import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Article } from "src/src/articles/entities/article.entity";
import { Entity } from "src/src/generics/domain/entity.interface";

@Schema({
	timestamps: true,
})
export class Publication implements Entity {
	id: string;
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
	// @Prop({
	// 	type: mongoose.Schema.Types.ObjectId,
	// 	ref: PublicationCrawler.name,
	// })
	// publicationCrawler: PublicationCrawlerDocument;
	// crawler: CrawlerDocument;
}

export type PublicationDocument = mongoose.HydratedDocument<Publication>;
export const PublicationSchema = SchemaFactory.createForClass(Publication);
