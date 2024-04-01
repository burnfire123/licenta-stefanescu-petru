import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Publication } from "../publications/entities/publication.entity";
import { ArticlesController } from "./articles.controller";
import { Article, ArticleSchema } from "./entities/article.entity";
import { ArticlesRepository } from "./repositories/article.repository";
import { ArticlesService } from "./services/articles.service";

@Module({
  controllers: [ArticlesController],
  providers: [ArticlesService, ArticlesRepository],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Article.name,
        useFactory: () => {
          const schema = ArticleSchema;
          schema.pre("findOne", function () {
            this.populate([
              {
                path: "rejectedContent",
                populate: {
                  path: "rejectionRule",
                },
              },
              {
                path: "publication",
              },
              {
                path: "trainingData",
              },
            ]);
          });
          schema.post("save", async function () {
            await this.$model(Publication.name).updateOne(
              {
                _id: this.publication.id,
              },
              {
                $addToSet: {
                  articles: this._id,
                },
              },
            );
          });
          schema.pre(
            "deleteOne",
            { document: true, query: false },
            async function () {
              await this.$model(Publication.name).updateMany(
                {
                  _id: this.publication.id,
                },
                {
                  $pull: {
                    articles: this._id,
                  },
                },
              );
            },
          );
          return schema;
        },
      }
    ])
  ]
})
export class ArticlesModule { }
