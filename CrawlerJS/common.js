import GatewayService from "./GatewayService.js";
import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";
import amqplib from "amqplib";

export const ARTICLES_QUEUE = "articles";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  const usageMessage =
    "Usage: node --experimental-json-modules index.js <publication_url> <publication_name> <gateway_http_url> <gateway_rmq_url> <crawler_id>";
  if (args.length < 5) {
    throw new Error(usageMessage);
  }
}

function initLogger() {
  const formatter = (message, context) => {
    message.unshift(`[${context.level.name}] ${new Date().toUTCString()}`);
  };
  Logger.useDefaults({
    defaultLevel: Logger.DEBUG,
    formatter: formatter,
  });
}

export default async function initApp(params) {
  const args = [
    "https://www.monitorulsv.ro/Politic-local/",
    "Monitorul de Suceava",
    "http://localhost:8080",
    "amqp://localhost",
    "f6a46e66-5fc9-446f-a04f-8dc256193b0d"
  ];
  checkArgs(args);
  initLogger();

  const [publicationURL, publicationName, gatewayHTTPUrl, gatewayRMQUrl, crawlerId] = args;
  const payloadQueue = [];
  const rmqConnection = await amqplib.connect(gatewayRMQUrl);
  const rmqChannel = await rmqConnection.createChannel();
  await rmqChannel.assertQueue(ARTICLES_QUEUE);
  const gatewayService = new GatewayService(gatewayHTTPUrl, rmqChannel);
  const currentPublication = await gatewayService.addPublication({
    name: publicationName,
    url: publicationURL,
    crawlerId
  });
  const articleSender = new ArticleSender(
    payloadQueue,
    gatewayService,
    currentPublication
  );

  return {articleSender, payloadQueue, publicationURL};
}
