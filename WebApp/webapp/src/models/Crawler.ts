import { Publication } from "./Publication";
import { PublicationCrawler } from "./PublicationCrawler";

export interface Crawler {
	_id: string;
	type: string;
	active: boolean;
	publicationCrawlers: PublicationCrawler[];
	publications: Publication[];
	// configs: CrawlerConfig[];
	// user?: User;
	// userId?: string;
  }