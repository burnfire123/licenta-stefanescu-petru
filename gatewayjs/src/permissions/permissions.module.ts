import { Module } from "@nestjs/common";
import { PermissionsService } from "./services/permissions.service";
import { PermissionsController } from "./controllers/permissions.controller";
import { PermissionRepository } from "./repositories/permission.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [PermissionsController],
	providers: [PermissionsService, PermissionRepository],
	exports: [PermissionRepository],
	imports: [
		DatabaseModule,
	],
})
export class PermissionsModule { }
