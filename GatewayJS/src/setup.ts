import { createClient } from "redis";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";
import { MongoClient } from "mongodb";

const rmqQueues = ["articles"];

dotenv.config();

export async function acquireDbConnection(): Promise<MongoClient> {
  const connection = new MongoClient(process.env.MONGO_URL, {
    connectTimeoutMS: 2000,
  });
  await connection.connect();
  return connection;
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
