import GatewayService from "./GatewayService.js";
import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";
import amqplib from "amqplib";

export const ARTICLES_QUEUE = "articles";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  const usageMessage =
    "Usage: node --experimental-json-modules index.js <publication_url> <publication_name> <gateway_http_url> <gateway_rmq_url> <crawler_id>";
  if (args.length < 6) {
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
    "1adfa182-b3da-487c-a4e3-93731d4aaba5", //crawler id
    "237f0089b4e621058b0a55d4cb2848c5cedc08fb05b4b3e56818ca756deabfb905a12e55db363cdb3982d2d02e3a4b80efbc1aa2c47a8e60c52120d51b96202f87c0b7bd7a5fe6622fce9aed869ffcb1db69c3155892b9f697923272f2fbd2c5309e6e76dce7d6fd3bade02c4af65a14e934f089b26e8932b5349fdba290c497", // crawler token
  ];
  checkArgs(args);
  initLogger();

  const [publicationURL, publicationName, gatewayHTTPUrl, gatewayRMQUrl, crawlerId, token] = args;
  const payloadQueue = [];
  const rmqConnection = await amqplib.connect(gatewayRMQUrl);
  const rmqChannel = await rmqConnection.createChannel();
  await rmqChannel.assertQueue(ARTICLES_QUEUE);
  const gatewayService = new GatewayService(gatewayHTTPUrl, rmqChannel);
  const currentPublication = await gatewayService.addPublication({
    name: publicationName,
    url: publicationURL,
    crawlerId,
    token
  });
  const articleSender = new ArticleSender(
    payloadQueue,
    gatewayService,
    currentPublication
  );

  return {articleSender, payloadQueue, publicationURL};
}
