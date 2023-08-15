import { Inject, Injectable, NestMiddleware } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { RateLimitService } from "./rate-limit.service";

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  constructor(
    @Inject(RateLimitService) private rateLimitingService: RateLimitService,
    @Inject(ConfigService) private configService: ConfigService,
  ) {}
  async use(req: any, res: any, next: () => void) {
    const MAX_REQUESTS_PER_MINUTE = this.configService.getOrThrow<number>(
      "MAX_REQUESTS_PER_MINUTE",
    );
    const REQUESTS_COOLDOWN_TIME_MINUTES =
      this.configService.getOrThrow<number>("REQUESTS_COOLDOWN_TIME_MINUTES");
    const requestsMade = await this.rateLimitingService.rateLimit(
      req.ip,
      REQUESTS_COOLDOWN_TIME_MINUTES,
      MAX_REQUESTS_PER_MINUTE,
    );
    if (requestsMade === -1) {
      res
        .status(429)
        .setHeader("retry-after", +REQUESTS_COOLDOWN_TIME_MINUTES * 60)
        .send();
      return;
    }
    next();
  }
}
