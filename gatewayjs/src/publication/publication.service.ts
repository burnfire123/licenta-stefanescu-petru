import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Crawler } from "../models/Crawler";
import { Publication } from "../models/Publication";
import FindByIdOperation from "../operations/FindByIdOperation";
import { IPublicationService } from "./publication.interface";

@Injectable()
export class PublicationService
  extends CRUDService<Publication>
  implements IPublicationService
{
  constructor(
    @InjectModel(Publication.name) publicationModel: Model<Publication>,
    @InjectModel(Crawler.name) private crawlerModel: Model<Crawler>,
  ) {
    super(publicationModel);
  }
  private findCrawlerByIdOperation: FindByIdOperation<Crawler> =
    new FindByIdOperation(this.crawlerModel);

  async create(data: Publication): Promise<Publication> {
    const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    return super.create(
      Object.assign({
        ...data,
        crawler,
      }),
    );
  }

  async update(id: string, data: Publication): Promise<Publication> {
    const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    return super.update(
      id,
      Object.assign({
        ...data,
        crawler,
      }),
    );
  }
}
