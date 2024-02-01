import { Publication } from "./Publication";
import { PublicationCrawler } from "./PublicationCrawler";
import { User } from "./User";

export interface Crawler {
	_id: string;
	id: string;
	type: string;
	active: boolean;
	publicationCrawlers: PublicationCrawler[];
	publications: Publication[];
	// configs: CrawlerConfig[];
	user?: User;
}
  
export interface CrawlerDTO {
	type: string;
	active: boolean;
}