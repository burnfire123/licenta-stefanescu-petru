import initApp from "./common.js";
import { RecursiveCrawler } from "./RecursiveCrawler.js";
import dotenv from "dotenv";

async function main() {

  dotenv.config();
  const { CRAWLER_ID, CRAWLER_TOKEN, GATEWAY_URL, RMQ_URL, PUBLICATION_NAME, PUBLICATION_URL } = process.env;
  const { publicationURL, payloadQueue, articleSender, configs } = await initApp({
    crawlerId: CRAWLER_ID,
    crawlerToken: CRAWLER_TOKEN,
    gatewayUrl: GATEWAY_URL,
    rmqUrl: RMQ_URL,
    publicationName: PUBLICATION_NAME,
    publicationUrl: PUBLICATION_URL
  });

  const crawler = new RecursiveCrawler(publicationURL, payloadQueue, articleSender, configs, CRAWLER_ID);
  const page = await crawler.init();
  await crawler.navigate(page);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
