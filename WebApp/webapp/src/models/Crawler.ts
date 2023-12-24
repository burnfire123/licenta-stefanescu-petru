import { Publication } from "./Publication";

export interface Crawler {
	type: string;
	active: boolean;
	// publicationCrawlers: PublicationCrawler[];
	publications: Publication[];
	// configs: CrawlerConfig[];
	// user?: User;
	// userId?: string;
  }