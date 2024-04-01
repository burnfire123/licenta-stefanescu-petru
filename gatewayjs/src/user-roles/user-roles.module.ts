import { Module } from '@nestjs/common';
import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { Role } from '../roles/entities/role.entity';
import { UserRole, UserRoleSchema } from './entities/user-role.entity';
import { UserRolesService } from './services/user-roles.service';
import { UserRolesController } from './user-roles.controller';
import { Model } from "mongoose";
import { User } from '../users/entities/user.entity';

@Module({
  controllers: [UserRolesController],
  providers: [UserRolesService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: UserRole.name,
      useFactory: (roleModel: Model<Role>) => {
        const schema = UserRoleSchema;
        schema.post("save", async function () {
          await roleModel.updateOne(
            {
              _id: this.role,
            },
            {
              $addToSet: {
                users: this,
              },
            },
          );
          await this.$model(User.name).updateOne(
            {
              _id: this.user,
            },
            {
              $addToSet: {
                roleAssignments: this,
              },
            },
          );
        });
        schema.pre(
          "deleteOne",
          { document: true, query: false },
          async function () {
            await roleModel.updateOne(
              {
                _id: this.role,
              },
              {
                $pull: {
                  users: this.id,
                },
              },
            );
            await this.$model(User.name).updateOne(
              {
                _id: this.user,
              },
              {
                $pull: {
                  roleAssignments: this.id,
                },
              },
            );
          },
        );
        return schema;
      },
      inject: [getModelToken(Role.name)],
    },
  ])]
})
export class UserRolesModule { }
