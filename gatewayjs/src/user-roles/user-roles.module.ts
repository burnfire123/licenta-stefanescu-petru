import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Role } from "../roles/entities/role.entity";
import { UserRole, UserRoleSchema } from "./entities/user-role.entity";
import { UserRolesService } from "./services/user-roles.service";
import { UserRolesController } from "./user-roles.controller";
import { User } from "../users/entities/user.entity";
import { UserRoleRepository } from "./repositories/user-role.repository";

@Module({
	controllers: [UserRolesController],
	providers: [UserRolesService, UserRoleRepository],
	exports: [UserRoleRepository],
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: UserRole.name,
				useFactory: () => {
					const schema = UserRoleSchema;
					schema.post("save", async function () {
						await this.$model(Role.name).updateOne(
							{
								_id: this.role,
							},
							{
								$addToSet: {
									users: this,
								},
							},
						);
						await this.$model(User.name).updateOne(
							{
								_id: this.user,
							},
							{
								$addToSet: {
									roleAssignments: this,
								},
							},
						);
					});
					schema.pre(
						"deleteOne",
						{ document: true, query: false },
						async function () {
							await this.$model(Role.name).updateOne(
								{
									_id: this.role,
								},
								{
									$pull: {
										users: this.id,
									},
								},
							);
							await this.$model(User.name).updateOne(
								{
									_id: this.user,
								},
								{
									$pull: {
										roleAssignments: this.id,
									},
								},
							);
						},
					);
					return schema;
				},
				inject: [],
			},
		]),
	],
})
export class UserRolesModule { }
