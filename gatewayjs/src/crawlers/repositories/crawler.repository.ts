import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler, CrawlerDocument } from "../entities/crawler.entity";
import { ICrawlerRepository } from "./interfaces/crawler.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongorepository";

export class CrawlerRepository extends MongoRepository<Crawler, CrawlerDocument, CreateCrawlerDto, UpdateCrawlerDto> implements ICrawlerRepository {
  constructor(@InjectModel(Crawler.name) crawlerModel: Model<Crawler>) {
    super(crawlerModel);
  }
  getEntityFromDocument(
    document: Document<unknown, {}, Crawler> &
      Crawler & { _id: Types.ObjectId },
  ): Crawler {
    return {
      id: document.id,
      active: document.active,
      configs: document.configs,
      type: document.type,
      user: document.user,
    };
  }
  async create(data: CreateCrawlerDto): Promise<Crawler> {
    const result = await this.model.create({
      active: data.active,
      configs: data.configs,
      type: data.type,
      user: data.userId,
    });
    return this.getEntityFromDocument(result);
  }
  async update(id: string, data: UpdateCrawlerDto): Promise<Crawler> {
    const result = await this.model.findByIdAndUpdate(id, {
      $set: {
        active: data.active,
        configs: data.configs,
        type: data.type,
        user: data.userId,
      }
    });
    return this.getEntityFromDocument(result);
  }
}
