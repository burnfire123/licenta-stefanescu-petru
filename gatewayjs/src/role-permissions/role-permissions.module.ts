import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { PermissionsModule } from "../permissions/permissions.module";
import { RolesModule } from "../roles/roles.module";
import { RolePermissionController } from "./controllers/role-permissions.controller";
import { RolePermissionRepository } from "./repositories/role-permission.repository";
import { RolePermissionService } from "./services/role-permission.service";

@Module({
	controllers: [RolePermissionController],
	providers: [RolePermissionService, RolePermissionRepository],
	exports: [RolePermissionRepository],
	imports: [
		RolesModule,
		PermissionsModule,
		DatabaseModule,
	],
})
export class RolePermissionsModule { }
