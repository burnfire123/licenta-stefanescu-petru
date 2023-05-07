import config from "./config/config.json";
import { acquireDbConnection, acquireRmqConnection } from "./utils";

async function main() {
    if (!(["development", "production"].find(val => val === process.env.NODE_ENV))) {
        throw new Error("Wrong environment provided");
    }
    const { NODE_ENV: environment } = process.env;
    const envVariables = config[environment];
    const { rabbitmq: rmqConfig, ...databaseConfig } = envVariables;
    const articlesQueue = "articles";
    const rmqChannel = await acquireRmqConnection({
        ...rmqConfig, articlesQueue
    });
    rmqChannel.consume(articlesQueue, msg => {
        if (msg !== null) {
            console.log(msg.content.toString());
            rmqChannel.ack(msg);
        }
    });
    const dbConnection = await acquireDbConnection(databaseConfig);
    Publication
}

main();