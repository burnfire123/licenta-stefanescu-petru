// import { PrismaClient } from "@prisma/client";
import { PrismaClient, Prisma } from "@prisma/client";
import { Channel } from "amqplib";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";
import * as validate from "validate.js";
import { PublicationService } from "./services/PublicationService";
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
}

main().catch((ex) => {
  console.error(ex);
}).finally(async () => {
  await dbConnection.$disconnect();
  process.exit();
});
