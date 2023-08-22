import { Provider } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { MongoClient } from "mongodb";

export const testDbConnectionProvider: Provider = {
  provide: "testDbConnection",
  useFactory: async (configService: ConfigService) => {
    const client = new MongoClient(configService.getOrThrow("MONGO_URL"), {
      connectTimeoutMS: 2000,
    });
    try {
      await client.connect();
    } catch (err) {
      console.error(err);
    }
    return {
      client,
      db: client.db(configService.getOrThrow("MONGO_DB")),
    };
  },
  inject: [ConfigService],
};

export const dbConnectionProvider: Provider = {
  provide: "dbConnection",
  useFactory: async (configService: ConfigService) => {
    const client = new MongoClient(configService.getOrThrow("MONGO_URL"), {
      connectTimeoutMS: 2000,
    });
    await client.connect();
    return client.db(configService.getOrThrow("MONGO_DB"));
  },
  inject: [ConfigService],
};
