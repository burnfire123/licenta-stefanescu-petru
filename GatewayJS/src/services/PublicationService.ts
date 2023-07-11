import { CRUDService, ICRUDService } from "./CRUDService";
import { PrismaClient, Publication } from "@prisma/client";
import NotFoundError from "../models/errors/NotFoundError";
import ConflictError from "../models/errors/ConflictError";

export interface IPublicationService extends ICRUDService<Publication> {
}

export class PublicationService extends CRUDService<Publication>
  implements IPublicationService {
  constructor(dbConnection: PrismaClient) {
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
        type: "string",
      },
    }, {
      crawler: {
        include: {
          configs: true,
        },
      },
      articles: true,
    });
  }

  async create(data: Publication): Promise<Publication> {
    const crawler = await this.dbConnection.crawler.findUnique({
      where: {
        id: data?.crawlerId,
      },
    });
    if (!crawler) {
      throw new NotFoundError("crawler", { id: data?.crawlerId });
    }
    if (!crawler.active) {
      throw new ConflictError("Crawler is disabled.", {
        id: crawler.id,
        lastUpdated: crawler.updatedAt,
      });
    }
    return super.create(data);
  }
}
