import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongoClient } from "mongodb";

export const dbProvider: Provider = {
  provide: "dbConnection",
  useFactory: async (configService: ConfigService) => {
    const connection = new MongoClient(configService.getOrThrow("MONGO_URL"), {
      connectTimeoutMS: 2000,
    });
    await connection.connect();
    return connection.db(configService.getOrThrow("MONGO_DB"));
  },
  inject: [ConfigService],
};
