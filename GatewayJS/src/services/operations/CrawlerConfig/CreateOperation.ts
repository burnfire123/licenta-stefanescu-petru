import { Db } from "mongodb";
import { Crawler, CrawlerConfig } from "../../../models/Crawler";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";

type IInput = CrawlerConfig;
type IOutput = CrawlerConfig & { crawler: Crawler };
export default class CreateCrawlerConfigOperation
  extends CreateOperation<IInput, IOutput> {
  private crawlerFindOperation: FindByIdOperation<Crawler> =
    new FindByIdOperation(this.dbConnection, "crawler");
  constructor(dbConnection: Db) {
    super(dbConnection, "crawlerConfig", {
      name: {
        presence: true,
        type: "string",
      },
      value: {
        presence: true,
        type: "string",
      },
      crawlerId: {
        presence: true,
        type: "string",
      },
    }, {
      crawler: true,
    });
  }

  async execute(data: CrawlerConfig & { currentUser?: any }): Promise<IOutput> {
    await this.crawlerFindOperation.execute(data.crawlerId);
    return super.execute(data);
  }
}
