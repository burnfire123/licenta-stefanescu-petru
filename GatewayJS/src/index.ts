import { PrismaClient } from "@prisma/client";
import { Channel } from "amqplib";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";
import morgan from "morgan";
import express from "express";
import { PublicationService } from "./services/PublicationService";
import { ArticleService } from "./services/ArticleService";
import { CrawlerService } from "./services/CrawlerService";
import IRMQService from "./services/IRMQService";
import { ContentFilterService } from "./services/ContentFilterService";
import { RejectedContentService } from "./services/RejectedContentService";
import { UserService } from "./services/UserService";
import moment from "moment";
import { PermissionService } from "./services/PermissionService";
import { RoleService } from "./services/RoleService";
import { AuthorizationService } from "./services/AuthorizationService";
import { createClient } from "redis";
import RateLimitingService from "./services/RateLimitingService";
import { InvalidConfigError } from "./models/errors/InvalidConfigError";
import { CustomHTTPError } from "./models/errors/CustomError";
let dbConnection: PrismaClient;
let rmqChannel: Channel;
let redisConnection;

const env = "development";
const rmqQueues = ["articles"];

export async function acquireDbConnection() {
  const prisma = new PrismaClient();
  return prisma;
}

export async function acquireRmqConnection() {
  const rmqConnection = await amqplib.connect(process.env.RMQ_URL);
  const rmqChannel = await rmqConnection.createChannel();
  for (const queue of rmqQueues) {
    await rmqChannel.assertQueue(queue);
  }
  await rmqChannel.prefetch(1);
  return rmqChannel;
}

export async function acquireRedisConnection() {
  const { REDIS_URL } = process.env;
  const redisConnection = createClient({
    url: REDIS_URL,
  });
  await redisConnection.connect();
  return redisConnection;
}

async function main() {
  dotenv.config();
  if (
    !(["development", "production"].find((val) => val === process.env.NODE_ENV))
  ) {
    throw new InvalidConfigError();
  }
  rmqChannel = await acquireRmqConnection();
  dbConnection = await acquireDbConnection();
  redisConnection = await acquireRedisConnection();
  const publicationService = new PublicationService(dbConnection);
  const articleService = new ArticleService(dbConnection);
  const crawlerService = new CrawlerService(dbConnection);
  const contentFilterService = new ContentFilterService(dbConnection);
  const rejectedContentService = new RejectedContentService(dbConnection);
  const userService = new UserService(dbConnection);
  const permissionService = new PermissionService(dbConnection);
  const roleService = new RoleService(dbConnection);
  const authorizationService = new AuthorizationService(dbConnection);
  const rateLimitingService = new RateLimitingService(redisConnection);
  await authorizationService.init();
  const rmqServices: IRMQService[] = [articleService];
  rmqServices.forEach((service) => service.mapRMQMethods(rmqChannel));
  const httpServices = [
    publicationService,
    articleService,
    crawlerService,
    contentFilterService,
    rejectedContentService,
    userService,
    permissionService,
    roleService,
  ];
  const expressApp = express();
  expressApp.use(express.json());
  expressApp.use(morgan("combined"));
  expressApp.use(async function (req, res, next) {
    const { MAX_REQUESTS_PER_MINUTE, REQUESTS_COOLDOWN_TIME_MINUTES } =
      process.env;
    const requestsMade = await rateLimitingService.rateLimit(
      req.ip,
      +REQUESTS_COOLDOWN_TIME_MINUTES,
      +MAX_REQUESTS_PER_MINUTE,
    );
    if (requestsMade === -1) {
      res.status(429).setHeader(
        "retry-after",
        +REQUESTS_COOLDOWN_TIME_MINUTES * 60,
      )
        .send();
      return;
    }
    return next();
  });
  expressApp.use(async function (req, res, next) {
    const { headers: { authorization }, url, method } = req;
    const exceptedRoutes: { method?: string; route: string }[] = [
      {
        route: "/user.login",
      },
      {
        route: "/user.register",
      }
    ];
    if (exceptedRoutes.find((item) => {
      const { route, method: routeMethod } = item;
      if (!routeMethod) {
        return route === url;
      }
      return method === routeMethod && route === url;
    })) {
      return next();
    }
    if (!authorization) {
      return res.status(403).send({ error: "No token provided!" });
    }
    const token = authorization.substring("Bearer ".length);
    try {
      await authorizationService.authorizeAction(token, url, method);
      const { user } = await userService.findUserByToken(token);
      req.body.currentUser = user;
      return next();
    } catch (err) {
      console.error(err);
      res.status(403).send({ error: "Provided token is invalid!" });
    }
  });
  httpServices.forEach((service) => {
    const startTime = moment();
    service.mapHTTPRoutes(expressApp);
    const endTime = moment();
    console.log(
      `[${service.constructor.name}]Mapped HTTP routes in ${
        endTime.diff(startTime, "milliseconds")
      } milliseconds.`,
    );
  });
  expressApp.use(function (err, _req, res, next) {
    if (!err) {
      return next();
    }
    console.error(JSON.stringify(err));
    if (err instanceof CustomHTTPError) {
      res.status(err.HTTPCode).send(err);
    }
    next(err);
  });
  expressApp.listen(+process.env.HTTP_PORT, () => {
    console.log(`App running on port ${process.env.HTTP_PORT}`);
  });
}

main().catch((ex) => {
  console.error(ex);
}).finally(async () => {
  await dbConnection.$disconnect();
});
