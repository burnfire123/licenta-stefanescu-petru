import GatewayService from "./GatewayService.js";
import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  const usageMessage =
    "Usage: node --experimental-json-modules index.js <publication_url> <publication_name> <gateway_url>";
  if (args.length < 3) {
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
  const args = ["https://www.monitorulsv.ro/Politic-local/", "Monitorul de Suceava", "http://localhost:8080"];
  checkArgs(args);
  initLogger();

  const publicationURL = args[0];
  const publicationName = args[1];
  const gatewayUrl = args[2];
  const payloadQueue = [];
  const gatewayService = new GatewayService(gatewayUrl);
  const {dataSource} = params;
  const currentPublication = await gatewayService.addPublication({
    name: publicationName,
    url: publicationURL,
    dataSource
  });
  const articleSender = new ArticleSender(
    payloadQueue,
    gatewayService,
    currentPublication
  );

  return {articleSender, payloadQueue, publicationURL};
}
