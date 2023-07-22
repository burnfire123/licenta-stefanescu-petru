import { Db, WithId } from "mongodb";
import { Publication } from "../../../models/Publication";
import ConflictError from "../../../models/errors/ConflictError";
import NotFoundError from "../../../models/errors/NotFoundError";
import { Crawler } from "../../../models/Crawler";
import UpdateOperation from "../UpdateOperation";

type IInput = WithId<Publication>;

export default class UpdatePublicationOperation
  extends UpdateOperation<IInput> {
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
  async execute(data: IInput): Promise<IInput> {
    const crawler = await this.dbConnection.collection<Crawler>("crawler")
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
