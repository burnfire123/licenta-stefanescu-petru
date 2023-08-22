import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "../business/crudservice/crudservice";
import { Crawler } from "../models/Crawler";
import ChangeCrawlerStatusOperation from "../operations/Crawler/ChangeCrawlerStatusOperation";
import CreateCrawlerOperation from "../operations/Crawler/CreateOperation";
import { ICrawlerService } from "./crawler.interface";

@Injectable()
export class CrawlerService
  extends CRUDService<Crawler>
  implements ICrawlerService
{
  private async changeCrawlerStatus(
    id: string,
    status: boolean,
  ): Promise<Crawler> {
    return this.changeCrawlerStatusOperation.execute({ id, status });
  }
  async activateCrawler(id: string): Promise<Crawler> {
    return this.changeCrawlerStatus(id, true);
  }
  deactivateCrawler(id: string): Promise<Crawler> {
    return this.changeCrawlerStatus(id, false);
  }
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "crawler", {
      type: {
        type: "string",
        inclusion: ["recursive", "robots_file", "manual"],
      },
      userId: {
        presence: true,
      },
    });
  }
  private changeCrawlerStatusOperation: ChangeCrawlerStatusOperation =
    new ChangeCrawlerStatusOperation(this.dbConnection);
  protected createOperation: CreateCrawlerOperation =
    new CreateCrawlerOperation(this.dbConnection);
}
