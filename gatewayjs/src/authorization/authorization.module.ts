import {
	MiddlewareConsumer,
	Module,
	NestModule,
	RequestMethod,
} from "@nestjs/common";
import { UserRolesModule } from "../user-roles/user-roles.module";
import { UsersModule } from "../users/users.module";
import { AuthorizationMiddleware } from "./authorization.middleware";
import { AuthorizationService } from "./services/authorization.service";

@Module({
	providers: [AuthorizationMiddleware, AuthorizationService],
	exports: [AuthorizationMiddleware],
	imports: [UsersModule, UserRolesModule],
})
export class AuthorizationModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer
			.apply(AuthorizationMiddleware)
			.exclude(
				{
					path: "/users/register",
					method: RequestMethod.ALL,
				},
				{
					path: "/users/login",
					method: RequestMethod.ALL,
				},
				{
					path: "/api",
					method: RequestMethod.ALL,
				}
			)
			.forRoutes("*");
	}
}
