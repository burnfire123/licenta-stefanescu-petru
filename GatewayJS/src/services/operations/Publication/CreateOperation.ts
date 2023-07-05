import { Crawler, PrismaClient, Publication } from "@prisma/client";
import ConflictError from "../../../models/errors/ConflictError";
import NotFoundError from "../../../models/errors/NotFoundError";
import CreateOperation from "../CreateOperation";

type IInput = Publication;

export default class CreateCrawlerOperation
  extends CreateOperation<IInput> {
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "crawler", {
      type: {
        type: "string",
        inclusion: ["programatic", "robots_file", "visual", "manual"],
      },
      userId: {
        presence: true,
        type: "string",
      },
    });
  }
  async execute(data: IInput): Promise<IInput> {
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
    return super.execute(data);
  }
}
