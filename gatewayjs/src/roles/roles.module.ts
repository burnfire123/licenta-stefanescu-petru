import { Module } from "@nestjs/common";
import { RoleController } from "./controllers/roles.controller";
import { RoleService } from "./services/roles.service";
import { RoleRepository } from "./repositories/role.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [RoleController],
	providers: [RoleService, RoleRepository],
	exports: [RoleRepository],
	imports: [
		DatabaseModule,
	],
})
export class RolesModule { }
