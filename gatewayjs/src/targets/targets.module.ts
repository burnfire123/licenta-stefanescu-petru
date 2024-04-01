import { Module } from "@nestjs/common";
import { TargetsService } from "./services/targets.service";
import { TargetsController } from "./targets.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { Target, TargetSchema } from "./entities/target.entity";

@Module({
  controllers: [TargetsController],
  providers: [TargetsService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: Target.name,
      useFactory: () => {
        const schema = TargetSchema;
        schema.pre("save", async function () {
          for (const relation of this.relations) {
            await this.$model(Target.name).updateOne(
              {
                _id: relation.otherId,
              },
              {
                $addToSet: {
                  relations: {
                    active: true,
                    kind: relation.kind === "parent" ? "child" : "parent",
                    otherId: this.id,
                    data: relation.data,
                  },
                },
              },
            );
          }
        });
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            for (const relation of this.relations) {
              await this.$model(Target.name).updateOne(
                {
                  _id: relation.otherId,
                },
                {
                  $pull: {
                    relations: {
                      otherId: this._id,
                    },
                  },
                },
              );
            }
          },
        );
        return schema;
      },
    },
  ])]
})
export class TargetsModule { }
