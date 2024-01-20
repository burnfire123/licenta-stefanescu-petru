import { Crawler } from "./Crawler";
import { Publication } from "./Publication";

export interface PublicationCrawler {
	publication: Publication;
	crawler: Crawler;
  }