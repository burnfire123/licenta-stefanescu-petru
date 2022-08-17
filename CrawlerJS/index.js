import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";
import { Crawler } from "./Crawler.js";
import GatewayService from "./GatewayService.js";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  const usageMessage = "Usage: node --experimental-json-modules index.js <publication_url> <publication_name> <PROGRAMATIC | VISUAL> <gateway_url>";
  if (args.length < 4) {
    Logger.error(usageMessage);
    process.exit(1);
  }

  if (args[3] !== "PROGRAMATIC" && args[3] !== "VISUAL") {
    Logger.error(usageMessage);
    process.exit(2);
  }
}

async function main() {
  const formatter = (message, context) => {
    message.unshift(`[${context.level.name}] ${new Date().toUTCString()}`);
  };
  Logger.useDefaults({
    defaultLevel: Logger.WARN,
    formatter: formatter,
  });

  const args = process.argv.slice(2);
  checkArgs(args);
  
  const publicationURL = args[0];
  const publicationName = args[1];
  const gatewayUrl = args[2];
  
  const payloadQueue = [];
  
  const gatewayService = new GatewayService(gatewayUrl);
  
  const currentPublication = await gatewayService.addPublication({
    name: publicationName,
    url: publicationURL,
  });

  const articleSender = new ArticleSender(payloadQueue, gatewayService, currentPublication);
  
  const crawler = new Crawler(publicationURL, payloadQueue, articleSender);
  crawler.navigate();
}

main();
