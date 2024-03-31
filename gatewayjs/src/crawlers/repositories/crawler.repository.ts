import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "./interfaces/crawler.repository.interface";
import { Model } from "mongoose";

export class CrawlerRepository implements ICrawlerRepository {
  constructor(@InjectModel(Crawler.name) private crawlerModel: Model<Crawler>) {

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
    const result = await this.crawlerModel.create(data);
    return this.getEntityFromDocument(result);
  }
  async update(id: string, data: UpdateCrawlerDto): Promise<Crawler> {
    const result = await this.crawlerModel.findByIdAndUpdate(id, {
      $set: {
        active: data.active,
        configs: data.configs,
        type: data.type,
        user: data.user,
      }
    });
    return this.getEntityFromDocument(result);
  }
  async findById(id: string): Promise<Crawler> {
    const result = await this.crawlerModel.findById(id);
    return this.getEntityFromDocument(result);
  }
  async getAll(): Promise<Crawler[]> {
    const result = await this.crawlerModel.find({});
    return result.map(this.getEntityFromDocument);
  }
  async delete(id: string): Promise<Crawler> {
    const result = await this.crawlerModel.findByIdAndDelete(id);
    return this.getEntityFromDocument(result);
  }
}
