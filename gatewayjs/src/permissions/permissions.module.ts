import { Module } from "@nestjs/common";
import { PermissionsService } from "./services/permissions.service";
import { PermissionsController } from "./permissions.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { Permission, PermissionSchema } from "./entities/permission.entity";
import { RolePermission } from "../role-permissions/entities/role-permission.entity";

@Module({
  controllers: [PermissionsController],
  providers: [PermissionsService],
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: Permission.name,
        useFactory: () => {
          const schema = PermissionSchema;
          schema.pre(
            "deleteOne",
            {
              document: true,
              query: false,
            },
            async function () {
              await this.$model(RolePermission.name).deleteMany({
                permission: this._id,
              });
            },
          );
          return schema;
        },
      },
    ])
  ]
})
export class PermissionsModule { }
