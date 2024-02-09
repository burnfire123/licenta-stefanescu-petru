import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { IsNotEmpty, IsString } from "class-validator";
import * as mongoose from "mongoose";
import { Publication } from "../publication";
import { PublicationCrawler } from "../publicationcrawler";
import { User } from "../user";

export class CrawlerConfig {
	@IsString()
	@IsNotEmpty()
	name: string;
	@IsString()
	@IsNotEmpty()
	value: string;
}

@Schema({
	timestamps: true,
})
export class Crawler {
	@Prop({
		required: true,
	})
	type: string;
	@Prop({
		required: true,
		default: true,
	})
	active: boolean;
	@Prop({
		required: true,
		default: [],
		type: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "PublicationCrawler",
			},
		],
	})
	publicationCrawlers: PublicationCrawler[];
	publications: Publication[];
	@Prop({
		required: true,
		default: [],
		type: [
			{
				name: { type: String, required: true },
				value: { type: mongoose.Schema.Types.Mixed, required: true },
			},
		],
	})
	configs: CrawlerConfig[];
	@Prop({
		required: true,
		type: mongoose.Schema.Types.ObjectId,
		ref: "User",
	})
	user?: User;
	userId?: string;
}

export type CrawlerDocument = mongoose.HydratedDocument<Crawler>;
export const CrawlerSchema = SchemaFactory.createForClass(Crawler);
