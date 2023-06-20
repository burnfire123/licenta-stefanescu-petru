// import { PrismaClient } from "@prisma/client";
import { PrismaClient, Prisma } from "@prisma/client";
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
let dbConnection: PrismaClient;
let rmqChannel: Channel;

const env = "development";
const rmqQueues = ['articles'];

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
    return rmqChannel;
}

async function main() {
    dotenv.config();
    if (
        !(["development", "production"].find((val) => val === process.env.NODE_ENV))
    ) {
        throw new Error("Wrong environment provided");
    }
    rmqChannel = await acquireRmqConnection();
    dbConnection = await acquireDbConnection();
    const publicationService = new PublicationService(dbConnection);
    const articleService = new ArticleService(dbConnection);
    const crawlerService = new CrawlerService(dbConnection);
    const contentFilterService = new ContentFilterService(dbConnection);
    const rejectedContentService = new RejectedContentService(dbConnection);
    const userService = new UserService(dbConnection);
    const permissionService = new PermissionService(dbConnection);
    const roleService = new RoleService(dbConnection);
    const rmqServices: IRMQService[] = [articleService];
    rmqServices.forEach(service => service.mapRMQMethods(rmqChannel));
    const httpServices = [publicationService, articleService, crawlerService, contentFilterService, rejectedContentService, userService, permissionService, roleService];
    const expressApp = express();
    expressApp.use(express.json());
    expressApp.use(morgan("combined"));
    httpServices.forEach(service => {
        const startTime = moment();
        service.mapHTTPRoutes(expressApp);
        const endTime = moment();
        console.log(`[${service.constructor.name}]Mapped HTTP routes in ${endTime.diff(startTime, 'milliseconds')} milliseconds.`);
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