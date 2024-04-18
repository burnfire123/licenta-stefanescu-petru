import {
	MiddlewareConsumer,
	Module,
	NestModule,
	RequestMethod,
} from "@nestjs/common";
import { ConfigurationModule } from "../configuration/configuration.module";
import { RedisModule } from "../redis/redis.module";
import { RateLimitMiddleware } from "./rate-limit.middleware";
import { RateLimitService } from "./rate-limit.service";

@Module({
	imports: [RedisModule, ConfigurationModule],
	providers: [RateLimitService, RateLimitMiddleware],
	exports: [RateLimitMiddleware],
})
export class RateLimitModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(RateLimitMiddleware).forRoutes({
			method: RequestMethod.ALL,
			path: "*",
		});
	}
}
