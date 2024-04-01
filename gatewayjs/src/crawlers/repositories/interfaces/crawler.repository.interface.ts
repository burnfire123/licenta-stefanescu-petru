import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { CreateCrawlerDto } from "../../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../../dto/update-crawler.dto";
import { Crawler } from "../../entities/crawler.entity";

export interface ICrawlerRepository
  extends ICRUDRepository<
    Crawler,
    CreateCrawlerDto,
    UpdateCrawlerDto
  > { }
