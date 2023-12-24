import { Article } from "./Article";
import { Crawler } from "./Crawler";

export interface Publication {
	_id: string;
	id: string;
	name: string;
	description?: string;
	url: string;
	articles: Article[];
	// publicationCrawler: PublicationCrawler;
	crawler: Crawler;
	// crawlerId?: string;
}