// import { PrismaClient } from "@prisma/client";
import { PrismaClient, Prisma } from "@prisma/client";
import { Channel } from "amqplib";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";
import morgan from "morgan";
import express from "express";
import { PublicationService } from "./services/PublicationService";
import { ArticleService } from "./services/ArticleService";
let dbConnection: PrismaClient;
let rmqChannel: Channel;

const env = "development";

export async function acquireDbConnection() {
    const prisma = new PrismaClient();
    return prisma;
}

export async function acquireRmqConnection() {
    const rmqConnection = await amqplib.connect(process.env.RMQ_URL);
    const rmqChannel = await rmqConnection.createChannel();
    await rmqChannel.assertQueue("articles");
    rmqChannel.consume("articles", (msg) => {
        if (msg !== null) {
            console.log(msg.content.toString());
            rmqChannel.ack(msg);
        }
    });
    return rmqChannel;
}

async function main() {
    if (
        !(["development", "production"].find((val) => val === process.env.NODE_ENV))
    ) {
        throw new Error("Wrong environment provided");
    }
    dotenv.config();
    rmqChannel = await acquireRmqConnection();
    dbConnection = await acquireDbConnection();
    const publicationService = new PublicationService(dbConnection);
    const articleService = new ArticleService(dbConnection);
    const services = [publicationService, articleService];
    const expressApp = express();
    expressApp.use(express.json());
    expressApp.use(morgan("combined"));
    services.forEach(service => service.mapHTTPRoutes(expressApp));
    expressApp.listen(+process.env.HTTP_PORT, () => {
        console.log(`App running on port ${process.env.HTTP_PORT}`);
    });
}

main().catch((ex) => {
    console.error(ex);
}).finally(async () => {
    await dbConnection.$disconnect();
});