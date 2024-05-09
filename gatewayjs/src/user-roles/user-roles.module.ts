import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { UserRoleRepository } from "./repositories/user-role.repository";
import { UserRolesService } from "./services/user-roles.service";
import { UserRolesController } from "./controllers/user-roles.controller";

@Module({
	controllers: [UserRolesController],
	providers: [UserRolesService, UserRoleRepository],
	exports: [UserRoleRepository],
	imports: [
		DatabaseModule,
	],
})
export class UserRolesModule { }
