import Logger from "js-logger";
import { ArticleSender } from "./ArticleSender.js";
import { Crawler } from "./Crawler.js";

function checkArgs(args) {
  Logger.info(`Received following arguments: ${args}`);
  if (args.length < 1) {
    Logger.error("Usage: node --experimental-json-modules index.js <url>");
    process.exit(1);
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

  const url = args[0];
  const payloadQueue = [];

  const articleSender = new ArticleSender(payloadQueue);
  
  const crawler = new Crawler(url, payloadQueue, articleSender);
  crawler.navigate();
}

main();
