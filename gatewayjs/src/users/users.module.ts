import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { DatabaseModule } from "../database/database.module";
import { RolesModule } from "../roles/roles.module";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { UsersController } from "./controllers/users.controller";
import { User, UserSchema } from "./entities/user.entity";
import { UserRepository } from "./repositories/user.repository";
import { UsersService } from "./services/users.service";

@Module({
	controllers: [UsersController],
	providers: [UsersService, UserRepository],
	exports: [UserRepository],
	imports: [
		RolesModule,
		UserRolesModule,
		DatabaseModule,
		MongooseModule.forFeatureAsync([
			{
				name: User.name,
				useFactory: () => {
					const schema = UserSchema;
					schema.index(
						{
							username: -1,
						},
						{
							unique: true,
						},
					);
					schema.pre("findOne", async function () {
						this.populate({
							path: "roleAssignments",
							populate: [
								{
									path: "role",
								},
							],
						});
					});
					return schema;
				},
			},
		]),
	],
})
export class UsersModule { }
