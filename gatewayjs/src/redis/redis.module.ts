import { Module } from "@nestjs/common";
import { redisConnection } from "./redis-connection";

@Module({
	providers: [redisConnection],
	exports: [redisConnection],
})
export class RedisModule {}
