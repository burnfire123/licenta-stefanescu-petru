import { IMongoRepository } from "../../../generics/repositories/interfaces/mongorepository.interface";
import { CreateCrawlerDto } from "../../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../../dto/update-crawler.dto";
import { Crawler, CrawlerDocument } from "../../entities/crawler.entity";

export interface ICrawlerRepository
  extends IMongoRepository<
    Crawler,
    CrawlerDocument,
    CreateCrawlerDto,
    UpdateCrawlerDto
  > {}
