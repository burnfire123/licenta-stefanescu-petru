import { Dialect, Sequelize } from "sequelize";
import amqplib from "amqplib";

export async function acquireDbConnection(options: {
    database: string,
    username: string,
    password: string,
    dialect: string
}) {
    const dbConnection = new Sequelize(options.database, options.username, options.password, {
        dialect: options.dialect as Dialect
    });
    await dbConnection.authenticate();
    return dbConnection;
}

export async function acquireRmqConnection(options: {
    url: string,
    articlesQueue: string
}) {
    const rmqConnection = await amqplib.connect(options.url);
    const rmqChannel = await rmqConnection.createChannel();
    await rmqChannel.assertQueue(options.articlesQueue);
    return rmqChannel;
}