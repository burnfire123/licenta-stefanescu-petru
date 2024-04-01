import { Module } from "@nestjs/common";
import { CrawlersService } from "./services/crawlers.service";
import { CrawlersController } from "./crawlers.controller";
import { getModelToken, MongooseModule } from "@nestjs/mongoose";
import { Crawler, CrawlerSchema } from "./entities/crawler.entity";
import { Model } from "mongoose";
import { User } from "../users/entities/user.entity";

@Module({
  controllers: [CrawlersController],
  providers: [CrawlersService],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Crawler.name,
        useFactory: (
          userModel: Model<User>,
        ) => {
          const schema = CrawlerSchema;
          schema.post("save", async function () {
            return userModel.updateOne(
              {
                _id: this.user.id,
              },
              {
                $addToSet: {
                  crawlers: this,
                },
              },
            );
          });
          schema.pre("findOne", async function () {
            this.populate([
              {
                path: "user",
              },
              {
                path: "publicationCrawlers",
                populate: {
                  path: "publication",
                },
              },
            ]);
          });
          schema.pre("find", async function () {
            this.populate([
              {
                path: "user",
                select: ["firstName", "lastName", "username", "_id"],
              },
            ]);
          });
          schema.pre(
            "deleteOne",
            { document: true, query: false },
            async function () {
              await userModel.updateOne(
                {
                  _id: this.user,
                },
                {
                  $pull: {
                    crawlers: this.id,
                  },
                },
              );
              await publicationCrawlerModel.deleteMany({
                crawler: this._id,
              });
            },
          );
          return schema;
        },
        inject: [
          getModelToken(User.name),
        ],
      },
    ])
  ]
})
export class CrawlersModule { }
