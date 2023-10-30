import GatewayService from "./GatewayService.js";
import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";
import amqplib from "amqplib";

export const ARTICLES_QUEUE = "articles";

function initLogger() {
  const formatter = (message, context) => {
    message.unshift(`[${context.level.name}] ${new Date().toUTCString()}`);
  };
  Logger.useDefaults({
    defaultLevel: Logger.DEBUG,
    formatter: formatter,
  });
}

/**
 * 
 * @param {{
 * publicationUrl: string,
 * publicationName: string,
 * gatewayUrl: string,
 * rmqUrl: string,
 * crawlerId: string,
 * crawlerToken: string
 * }} params 
 * @returns 
 */
export default async function initApp(params) {
  initLogger();

  const { publicationUrl, publicationName, gatewayUrl, rmqUrl, crawlerId, crawlerToken: token } = params;
  const payloadQueue = [];
  const rmqConnection = await amqplib.connect(rmqUrl);
  const rmqChannel = await rmqConnection.createChannel();
  await rmqChannel.assertQueue(ARTICLES_QUEUE);
  const gatewayService = new GatewayService(gatewayUrl, rmqChannel);
  const currentPublication = await gatewayService.addPublication({
    name: publicationName,
    url: publicationUrl,
    crawlerId,
    token
  });
  const { publicationCrawler: { crawler: { configs } } } = currentPublication;
  const articleSender = new ArticleSender(
    payloadQueue,
    gatewayService,
    currentPublication
  );

  return {articleSender, payloadQueue, publicationURL: publicationUrl, configs};
}
