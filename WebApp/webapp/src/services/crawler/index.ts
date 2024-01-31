import { ICRUDService } from "../CRUDService/ICRUDService";
import { CRUDService } from "../CRUDService";
import { Crawler, CrawlerDTO } from "../../models/Crawler";

export interface ICrawlerService extends ICRUDService<Crawler, CrawlerDTO> {
	
}

export class CrawlerService extends CRUDService<Crawler, CrawlerDTO> implements ICrawlerService {
	constructor() {
		super("crawler");
	}
}
export default new CrawlerService();