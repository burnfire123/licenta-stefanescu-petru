import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Crawler } from "../models/Crawler";

export interface ICrawlerService extends ICRUDService<Crawler> {
  activateCrawler(id: string): Promise<Crawler>;
  deactivateCrawler(id: string): Promise<Crawler>;
}
