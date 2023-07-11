import { CRUDService, ICRUDService } from "./CRUDService";
import { Crawler, PrismaClient } from "@prisma/client";
import { Express } from "express";
import ChangeCrawlerStatusOperation from "./operations/Crawler/ChangeCrawlerStatusOperation";
import CreateCrawlerOperation from "./operations/Crawler/CreateOperation";

export interface ICrawlerService extends ICRUDService<Crawler> {
  activateCrawler(id: string): Promise<Crawler>;
  deactivateCrawler(id: string): Promise<Crawler>;
}

export class CrawlerService extends CRUDService<Crawler>
  implements ICrawlerService {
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
    }, {
      publications: true,
    });
  }
  private changeCrawlerStatusOperation: ChangeCrawlerStatusOperation =
    new ChangeCrawlerStatusOperation(this.dbConnection);
  protected createOperation: CreateCrawlerOperation =
    new CreateCrawlerOperation(
      this.dbConnection,
    );

  mapHTTPRoutes(app: Express): void {
    super.mapHTTPRoutes(app);
    app.patch(`/${this.entityName}/:id/activate`, async (req, res, next) => {
      try {
        const results = await this.activateCrawler(req.params.id);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
    app.patch(`/${this.entityName}/:id/deactivate`, async (req, res, next) => {
      try {
        const results = await this.deactivateCrawler(req.params.id);
        res.send(results);
      } catch (err) {
        next(err);
      }
    });
  }
}
