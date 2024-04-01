import { Module } from "@nestjs/common";
import { ContentFiltersService } from "./services/content-filters.service";
import { ContentFiltersController } from "./content-filters.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { ContentFilter, ContentFilterSchema } from "./entities/content-filter.entity";

@Module({
  controllers: [ContentFiltersController],
  providers: [ContentFiltersService],
  imports: [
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
    ])
  ]
})
export class ContentFiltersModule { }
