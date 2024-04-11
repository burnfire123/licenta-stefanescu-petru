import { Module } from "@nestjs/common";
import { ContentFiltersService } from "./services/content-filters.service";
import { MongooseModule } from "@nestjs/mongoose";
import {
	ContentFilter,
	ContentFilterSchema,
} from "./entities/content-filter.entity";
import { DatabaseModule } from "../database/database.module";
import { ContentFiltersController } from "./controllers/content-filters.controller";

@Module({
	controllers: [ContentFiltersController],
	providers: [ContentFiltersService],
	imports: [
		DatabaseModule,
		MongooseModule.forFeatureAsync([
			{
				name: ContentFilter.name,
				useFactory: () => {
					const schema = ContentFilterSchema;
					schema.pre("findOne", function () {
						this.populate([
							{
								path: "rejectedContent",
								populate: {
									path: "article",
								},
							},
						]);
					});
					return schema;
				},
			},
		]),
	],
})
export class ContentFiltersModule { }
