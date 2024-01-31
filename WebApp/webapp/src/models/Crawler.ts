import { Publication } from "./Publication";
import { PublicationCrawler } from "./PublicationCrawler";

export interface Crawler {
	_id: string;
	id: string;
	type: string;
	active: boolean;
	publicationCrawlers: PublicationCrawler[];
	publications: Publication[];
	// configs: CrawlerConfig[];
	// user?: User;
	// userId?: string;
}
  
export interface CrawlerDTO {
	type: string;
	active: boolean;
}