import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { CrawlerDocument } from "../models/crawler";
import { CrawlerDTO } from "../models/crawler/dto";

export interface ICrawlerService extends ICRUDService<CrawlerDocument, CrawlerDTO> {
  activateCrawler(id: string): Promise<CrawlerDocument>;
  deactivateCrawler(id: string): Promise<CrawlerDocument>;
}
