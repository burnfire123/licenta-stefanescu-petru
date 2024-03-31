import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClient } from "redis";

export const redisConnection: Provider = {
  provide: "redisConnection",
  inject: [ConfigService],
  useFactory: async (configService: ConfigService) => {
    const REDIS_URL = configService.getOrThrow("REDIS_URL");
    const redisConnection = createClient({
      url: REDIS_URL,
    });
    await redisConnection.connect();
    return redisConnection;
  },
};
