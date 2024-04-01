import { Module } from "@nestjs/common";
import { PublicationsService } from "./services/publications.service";
import { PublicationsController } from "./publications.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { Publication, PublicationSchema } from "./entities/publication.entity";

@Module({
  controllers: [PublicationsController],
  providers: [PublicationsService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: Publication.name,
      useFactory: () => {
        const schema = PublicationSchema;
        schema.pre("find", async function () {
          this.populate([
            {
              path: "publicationCrawler",
              justOne: true,
              populate: {
                path: "crawler",
              },
            },
          ]);
        });
        schema.pre("findOne", async function () {
          this.populate([
            {
              path: "publicationCrawler",
              justOne: true,
              populate: {
                path: "crawler",
              },
            },
            {
              path: "articles",
            },
          ]);
        });
        schema.post("save", async function () {
          const publicationCrawler = await publicationCrawlerModel.create({
            publication: this,
            crawler: this.crawler,
          });
          await this.$model(Crawler.name).updateOne(
            {
              _id: this.crawler.id,
            },
            {
              $addToSet: {
                publicationCrawlers: publicationCrawler,
              },
            },
          );
          await this.updateOne({
            publicationCrawler,
          });
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            const result = await publicationCrawlerModel.findOne({
              publication: this._id,
            });
            await result.deleteOne();
          },
        );
        return schema;
      },
      inject: [],
    }
  ])]
})
export class PublicationsModule { }
