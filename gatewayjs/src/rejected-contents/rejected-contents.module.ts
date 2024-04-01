import { Module } from "@nestjs/common";
import { RejectedContentsService } from "./services/rejected-contents.service";
import { RejectedContentsController } from "./rejected-contents.controller";
import { getModelToken, MongooseModule } from "@nestjs/mongoose";
import { ContentFilter } from "../content-filters/entities/content-filter.entity";
import { Article } from "../articles/entities/article.entity";
import { RejectedContent, RejectedContentSchema } from "./entities/rejected-content.entity";
import { Model } from "mongoose";

@Module({
  controllers: [RejectedContentsController],
  providers: [RejectedContentsService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: RejectedContent.name,
      useFactory: (
        contentFilterModel: Model<ContentFilter>,
        articleModel: Model<Article>,
      ) => {
        const schema = RejectedContentSchema;
        schema.post("save", async function () {
          return Promise.all([
            contentFilterModel.updateOne(
              {
                _id: this.rejectionRule.id,
              },
              {
                $addToSet: {
                  rejectedContent: this,
                },
              },
            ),
            articleModel.updateOne(
              {
                _id: this.article.id,
              },
              {
                $addToSet: {
                  rejectedContent: this,
                },
              },
            ),
          ]);
        });
        const findMiddleware = function () {
          this.populate([
            {
              path: "rejectionRule",
            },
            {
              path: "article",
            },
          ]);
        };
        schema.pre("find", findMiddleware);
        return schema;
      },
      inject: [
        getModelToken(ContentFilter.name),
        getModelToken(Article.name),
      ],
    },
  ])]
})
export class RejectedContentsModule { }
