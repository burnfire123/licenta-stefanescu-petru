import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Article } from "../articles/entities/article.entity";
import { TrainData, TrainDataSchema } from "./entities/train-data.entity";
import { TrainDatasService } from "./services/train-datas.service";
import { TrainDatasController } from "./train-datas.controller";

@Module({
  controllers: [TrainDatasController],
  providers: [TrainDatasService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: TrainData.name,
      useFactory: () => {
        const schema = TrainDataSchema;
        schema.post("save", async function () {
          await this.$model(Article.name).updateOne(
            {
              _id: this.sourceArticle.id,
            },
            {
              $addToSet: {
                trainingData: this,
              },
            },
          );
        });
        schema.pre("findOne", async function () {
          this.populate(["sourceArticle"]);
        });
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            await this.$model(Article.name).updateOne(
              {
                _id: this.sourceArticle.id,
              },
              {
                $pull: {
                  trainingData: this._id,
                },
              },
            );
          },
        );
        return schema;
      },
    },
  ])]
})
export class TrainDatasModule { }
