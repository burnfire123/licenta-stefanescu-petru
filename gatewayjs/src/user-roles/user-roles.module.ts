import { Module } from "@nestjs/common";
import { UserRoleRepository } from "./repositories/user-role.repository";
import { UserRolesService } from "./services/user-roles.service";
import { UserRolesController } from "./user-roles.controller";

@Module({
	controllers: [UserRolesController],
	providers: [UserRolesService, UserRoleRepository],
	exports: [UserRoleRepository],
	imports: [
	],
})
export class UserRolesModule { }
