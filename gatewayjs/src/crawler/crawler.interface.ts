import { ObjectId } from "mongodb";
import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Crawler } from "src/models/Crawler";

export interface ICrawlerService extends ICRUDService<Crawler> {
  activateCrawler(id: ObjectId): Promise<Crawler>;
  deactivateCrawler(id: ObjectId): Promise<Crawler>;
}
