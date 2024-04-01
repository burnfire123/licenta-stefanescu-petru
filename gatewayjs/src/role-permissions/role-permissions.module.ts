import { Module } from "@nestjs/common";
import { RolePermissionsService } from "./services/role-permissions.service";
import { RolePermissionsController } from "./role-permissions.controller";
import { MongooseModule } from "@nestjs/mongoose";
import { RolePermission, RolePermissionSchema } from "./entities/role-permission.entity";

@Module({
  controllers: [RolePermissionsController],
  providers: [RolePermissionsService],
  imports: [MongooseModule.forFeatureAsync([
    {
      name: RolePermission.name,
      useFactory: () => RolePermissionSchema,
    }
  ])]
})
export class RolePermissionsModule { }
