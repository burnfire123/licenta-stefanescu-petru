import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserRole } from "../user-roles/entities/user-role.entity";
import { RolePermission } from "../role-permissions/entities/role-permission.entity";
import { Role, RoleSchema } from "./entities/role.entity";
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
		MongooseModule.forFeatureAsync([
			{
				name: Role.name,
				useFactory: () => {
					const schema = RoleSchema;
					schema.pre(
						"deleteOne",
						{
							document: true,
							query: false,
						},
						async function () {
							await this.$model(RolePermission.name).deleteMany({
								role: this._id,
							});
							await this.$model(UserRole.name).deleteMany({
								role: this._id,
							});
						},
					);
					return schema;
				},
			},
		]),
	],
})
export class RolesModule { }
