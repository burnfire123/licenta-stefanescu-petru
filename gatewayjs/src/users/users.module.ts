import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { User, UserSchema } from "./entities/user.entity";
import { UsersService } from "./services/users.service";
import { UsersController } from "./users.controller";

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: User.name,
      useFactory: () => {
        const schema = UserSchema;
        schema.index(
          {
            username: -1,
          },
          {
            unique: true,
          },
        );
        schema.pre("findOne", async function () {
          this.populate({
            path: "roleAssignments",
            populate: [
              {
                path: "role",
              },
            ],
          });
        });
        return schema;
      },
    },

  ])]
})
export class UsersModule { }
