import { Module } from "@nestjs/common";
import { RolesService } from "./services/roles.service";
import { RolesController } from "./roles.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { UserRole } from "../user-roles/entities/user-role.entity";
import { RolePermission } from "../role-permissions/entities/role-permission.entity";
import { Role, RoleSchema } from "./entities/role.entity";

@Module({
  controllers: [RolesController],
  providers: [RolesService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: Role.name,
      useFactory: () => {
        const schema = RoleSchema;
        schema.pre(
          "deleteOne",
          {
            document: true,
            query: false,
          },
          async function () {
            await this.$model(RolePermission.name).deleteMany({
              role: this._id,
            });
            await this.$model(UserRole.name).deleteMany({
              role: this._id,
            });
          },
        );
        return schema;
      },
    }
  ])]
})
export class RolesModule { }
