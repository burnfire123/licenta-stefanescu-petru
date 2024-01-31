import { Article } from "./Article";
import { Crawler } from "./Crawler";
import { PublicationCrawler } from "./PublicationCrawler";

export interface Publication {
	_id: string;
	id: string;
	name: string;
	description?: string;
	url: string;
	articles: Article[];
	publicationCrawler: PublicationCrawler;
	crawler: Crawler;
	// crawlerId?: string;
}

export interface PublicationDTO {
	name: string;
	description?: string;
	url: string;
	crawlerId: string;
}