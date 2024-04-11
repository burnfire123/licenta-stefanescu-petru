import { Module } from "@nestjs/common";
import { PermissionsService } from "./services/permissions.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Permission, PermissionSchema } from "./entities/permission.entity";
import { RolePermission } from "../role-permissions/entities/role-permission.entity";
import { PermissionsController } from "./controllers/permissions.controller";
import { PermissionRepository } from "./repositories/permission.repository";
import { DatabaseModule } from "../database/database.module";

@Module({
	controllers: [PermissionsController],
	providers: [PermissionsService, PermissionRepository],
	exports: [PermissionRepository],
	imports: [
		DatabaseModule,
		MongooseModule.forFeatureAsync([
			{
				name: Permission.name,
				useFactory: () => {
					const schema = PermissionSchema;
					schema.pre(
						"deleteOne",
						{
							document: true,
							query: false,
						},
						async function () {
							await this.$model(RolePermission.name).deleteMany({
								permission: this._id,
							});
						},
					);
					return schema;
				},
			},
		]),
	],
})
export class PermissionsModule { }
