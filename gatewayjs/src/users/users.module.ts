import { Module } from "@nestjs/common";
import { DatabaseModule } from "../database/database.module";
import { RolesModule } from "../roles/roles.module";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { UsersController } from "./controllers/users.controller";
import { UserRepository } from "./repositories/user.repository";
import { UsersService } from "./services/users.service";

@Module({
	controllers: [UsersController],
	providers: [UsersService, UserRepository],
	imports: [RolesModule, UserRolesModule, DatabaseModule],
	exports: [UserRepository, UsersService],
})
export class UsersModule { }
