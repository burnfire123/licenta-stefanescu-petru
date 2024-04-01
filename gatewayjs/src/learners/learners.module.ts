import { Module } from "@nestjs/common";
import { LearnersService } from "./services/learners.service";
import { LearnersController } from "./learners.controller";
import { getModelToken, MongooseModule } from "@nestjs/mongoose";
import { User } from "../users/entities/user.entity";
import { Learner, LearnerSchema } from "./entities/learner.entity";
import { Model } from "mongoose";

@Module({
  controllers: [LearnersController],
  providers: [LearnersService],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Learner.name,
        useFactory: (userModel: Model<User>) => {
          const schema = LearnerSchema;
          schema.post("save", async function () {
            await userModel.updateOne(
              {
                _id: this.user,
              },
              {
                $addToSet: {
                  learners: this,
                },
              },
            );
          });
          schema.pre("findOne", async function () {
            this.populate(["user"]);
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
                    learners: this.id,
                  },
                },
              );
            },
          );
          return schema;
        },
        inject: [getModelToken(User.name)],
      },
    ])
  ]
})
export class LearnersModule { }
