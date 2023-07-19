import { PrismaClient } from "@prisma/client";
import { createClient } from "redis";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";


const rmqQueues = ["articles"];

dotenv.config();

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