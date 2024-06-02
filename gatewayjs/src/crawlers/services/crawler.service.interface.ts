import { ICRUDService } from "../../generics/services/interfaces/crudservice.interface";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";

export interface ICrawlerService
	extends ICRUDService<Crawler, CreateCrawlerDto, UpdateCrawlerDto> {
	activateCrawler(id: string): Promise<Crawler>;
	deactivateCrawler(id: string): Promise<Crawler>;
}