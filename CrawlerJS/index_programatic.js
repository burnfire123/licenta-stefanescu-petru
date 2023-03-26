import initApp from "./common.js";
import { RecursiveCrawler } from "./RecursiveCrawler.js";

async function main() {

  const { publicationURL, payloadQueue, articleSender } = await initApp({});
  
  const crawler = new RecursiveCrawler(publicationURL, payloadQueue, articleSender);
  crawler.navigate();
}

main();
