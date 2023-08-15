import { createClient } from "redis";
import * as amqplib from "amqplib";
import * as dotenv from "dotenv";
import { MongoClient } from "mongodb";
import { WebSocketServer } from "ws";
import { IWSManager } from "./WSManager";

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
	});args
	await redisConnection.connect();
	return redisConnection;
}

export async function acquireWebSocketServer(wsManager: IWSManager): Promise<WebSocketServer> {
	const wss = new WebSocketServer({
		port: +process.env.WS_PORT
	});
	console.log("[WS] Started WebSocket server");
	wss.on("connection", function connection(ws, req) {
		const ip = req.socket.remoteAddress;
		console.log(`[WS] New connection. IP: ${ip}`);
		ws.send(`Hello! Please provide your token to continue. Example message: {"type": "connect", "token": "your_token", "learnerId": "id"}`);
		ws.on("error", function (err) {
			console.error(`[WS] ${err}`);
		});
		ws.on("message", async function message(data) {
			console.log(`[WS] Received data: ${data}`);
			await wsManager.handleMessage(data, ws);
		});
		ws.on("close", function close(code) {
			console.log(`[WS] Closed connection. IP: ${ip}. Code: ${code}`);
		});
	});
	return wss;
}
