import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Crawler, CrawlerDocument } from "../models/crawler";
import { CrawlerDTO } from "../models/crawler/dto";
import { WithCurrentUser } from "../models/user/WithCurrentUser";

export interface ICrawlerService extends ICRUDService<Crawler, CrawlerDocument, WithCurrentUser<CrawlerDTO>> {
  activateCrawler(id: string): Promise<CrawlerDocument>;
  deactivateCrawler(id: string): Promise<CrawlerDocument>;
}
