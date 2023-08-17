import { ObjectId } from "mongodb";
import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Crawler } from "../models/Crawler";

export interface ICrawlerService extends ICRUDService<Crawler> {
  activateCrawler(id: ObjectId): Promise<Crawler>;
  deactivateCrawler(id: ObjectId): Promise<Crawler>;
}
