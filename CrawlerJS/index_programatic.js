import initApp from "./common.js";
import { Crawler } from "./Crawler.js";

async function main() {

  const { publicationURL, payloadQueue, articleSender } = await initApp({
    dataSource: "programatic",
  });
  
  const crawler = new Crawler(publicationURL, payloadQueue, articleSender);
  crawler.navigate();
}

main();
