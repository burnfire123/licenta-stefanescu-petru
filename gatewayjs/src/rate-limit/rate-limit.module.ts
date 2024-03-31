import { Module } from '@nestjs/common';
import { RedisModule } from '../redis/redis.module';
import { RateLimitMiddleware } from './rate-limit.middleware';
import { RateLimitService } from './rate-limit.service';

@Module({
	imports: [RedisModule],
	providers: [RateLimitService, RateLimitMiddleware],
	exports: [RateLimitMiddleware]
})
export class RateLimitModule { }
