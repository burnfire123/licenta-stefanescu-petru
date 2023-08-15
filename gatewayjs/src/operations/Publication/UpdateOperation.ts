import { Db, WithId } from "mongodb";
import { Crawler } from "src/models/Crawler";
import ConflictError from "src/models/errors/ConflictError";
import NotFoundError from "src/models/errors/NotFoundError";
import { Publication } from "src/models/Publication";
import UpdateOperation from "../UpdateOperation";

type IInput = Publication;

export default class UpdatePublicationOperation extends UpdateOperation<IInput> {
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
    const crawler = await this.dbConnection
      .collection<Crawler>("crawler")
      .findOne({
        _id: data?.crawlerId,
      });
    if (!crawler) {
      throw new NotFoundError("crawler", { id: data?.crawlerId });
    }
    if (!crawler.active) {
      throw new ConflictError("Crawler is disabled.", {
        id: crawler._id,
        lastUpdated: crawler.updatedAt,
      });
    }
    return super.execute(data);
  }
}
