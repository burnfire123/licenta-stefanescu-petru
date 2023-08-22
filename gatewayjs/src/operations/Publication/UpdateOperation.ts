import { ConflictException, NotFoundException } from "@nestjs/common";
import { Db } from "mongodb";
import { WithId } from "src/src/models/WithId";
import { Crawler } from "../../models/Crawler";
import { Publication } from "../../models/Publication";
import FindByIdOperation from "../FindByIdOperation";
import UpdateOperation from "../UpdateOperation";

type IInput = Publication;

export default class UpdatePublicationOperation extends UpdateOperation<IInput> {
  private findCrawlerById: FindByIdOperation<Crawler> = new FindByIdOperation(
    this.dbConnection,
    this.entityName,
  );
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
  async execute(data: WithId<IInput>): Promise<WithId<IInput>> {
    const crawler = await this.findCrawlerById.execute(data.crawlerId);
    if (!crawler) {
      throw new NotFoundException({
        entity: "crawler",
        id: data?.crawlerId,
      });
    }
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler._id,
      });
    }
    return super.execute(data);
  }
}
