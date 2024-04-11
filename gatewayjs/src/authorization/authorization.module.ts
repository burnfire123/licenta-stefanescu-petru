import {
	MiddlewareConsumer,
	Module,
	NestModule,
	RequestMethod,
} from "@nestjs/common";
import { AuthorizationMiddleware } from "./authorization.middleware";
import { AuthorizationService } from "./services/authorization.service";

@Module({
	providers: [AuthorizationMiddleware, AuthorizationService],
	exports: [AuthorizationMiddleware],
})
export class AuthorizationModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer
			.apply(AuthorizationMiddleware)
			.exclude(
				{
					path: "/user/register",
					method: RequestMethod.ALL,
				},
				{
					path: "/user/login",
					method: RequestMethod.ALL,
				},
			)
			.forRoutes("*");
	}
}
