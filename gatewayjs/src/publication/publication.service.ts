import { ConflictException, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import CRUDService from "../business/crudservice/crudservice.service";
import { Crawler } from "../models/crawler";
import { Publication, PublicationDocument } from "../models/publication";
import { PublicationDTO, publicationJoiSchema } from "../models/publication/dto";
import FindByIdOperation from "../operations/FindByIdOperation";
import { idJoiSchema } from "../utils/validation/id.joischema";
import { IPublicationService } from "./publication.interface";

@Injectable()
export class PublicationService
  extends CRUDService<Publication, PublicationDocument, PublicationDTO>
  implements IPublicationService
{
  constructor(
    @InjectModel(Publication.name) publicationModel: Model<PublicationDocument>,
    @InjectModel(Crawler.name) private crawlerModel: Model<Crawler>,
  ) {
    super(publicationModel, publicationJoiSchema);
  }
  private findCrawlerByIdOperation: FindByIdOperation<Crawler> =
    new FindByIdOperation(this.crawlerModel);

  async create(data: PublicationDTO): Promise<PublicationDocument> {
    await this.validateCreateData(data);
    const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    return super.createInternal(
      {
        ...data,
        crawler,
        articles: [],
        publicationCrawler: undefined,
      },
    );
  }

  async update(id: string, data: PublicationDTO): Promise<PublicationDocument> {
    await idJoiSchema.validateAsync(id);
    await this.joiSchema.validateAsync(data);
    const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
    if (!crawler.active) {
      throw new ConflictException({
        error: "Crawler is disabled.",
        id: crawler.id,
      });
    }
    return super.updateInternal(
      id,
      {
        ...data,
        crawler,
        articles: undefined,
        publicationCrawler: undefined
      },
    );
  }
}
