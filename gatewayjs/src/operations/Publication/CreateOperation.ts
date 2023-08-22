import { ConflictException } from "@nestjs/common";
import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { Crawler } from "../../models/Crawler";
import { Publication } from "../../models/Publication";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";

type IInput = Publication;
type IOutput = Publication & { crawler: Crawler };

export default class CreatePublicationOperation extends CreateOperation<
  IInput,
  IOutput
> {
  constructor(dbConnection: Db) {
    super(dbConnection, "publication", {
      name: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
      },
      url: {
        presence: true,
        length: {
          minimum: 6,
        },
        type: "string",
        url: true,
      },
      crawlerId: {
        presence: true,
      },
    });
  }
  private findCrawler: FindByIdOperation<Crawler> =
    new FindByIdOperation<Crawler>(this.dbConnection, "crawler");
  async execute(data: IInput): Promise<WithId<IOutput>> {
    const crawler = await this.findCrawler.execute(data.crawlerId);
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler._id,
      });
    }
    const results = await super.execute(data);
    return { ...results, crawler };
  }
}
