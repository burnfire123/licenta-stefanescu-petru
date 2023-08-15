import { Inject, Injectable } from "@nestjs/common";
import { ObjectId, Db } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import { Crawler } from "src/models/Crawler";
import ChangeCrawlerStatusOperation from "src/operations/Crawler/ChangeCrawlerStatusOperation";
import CreateCrawlerOperation from "src/operations/Crawler/CreateOperation";
import { ICrawlerService } from "./crawler.interface";

@Injectable()
export class CrawlerService
  extends CRUDService<Crawler>
  implements ICrawlerService
{
  private async changeCrawlerStatus(
    id: ObjectId,
    status: boolean,
  ): Promise<Crawler> {
    return this.changeCrawlerStatusOperation.execute({ id, status });
  }
  async activateCrawler(id: ObjectId): Promise<Crawler> {
    return this.changeCrawlerStatus(id, true);
  }
  deactivateCrawler(id: ObjectId): Promise<Crawler> {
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
