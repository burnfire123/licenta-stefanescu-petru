import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Article } from "../../articles/entities/article.entity";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { Entity } from "../../generics/domain/entity.interface";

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
	@Prop({
		type: mongoose.Schema.Types.ObjectId,
		ref: Crawler.name,
		required: true,
	})
	crawler: Crawler;
}

export type PublicationDocument = mongoose.HydratedDocument<Publication>;
export const PublicationSchema = SchemaFactory.createForClass(Publication);
