import { Inject, Injectable } from "@nestjs/common";
import CRUDService from "../../generics/services/crud.service";
import { changeCrawlerStatusJoiSchema } from "../dto/change-crawler-status/change-crawler-status.joischema";
import { crawlerJoiSchema } from "../dto/crawler.joischema";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import ChangeCrawlerStatusOperation from "../operations/change-crawler-status.operation";
import { CreateCrawlerOperation } from "../operations/create-crawler.operation";
import { UpdateCrawlerOperation } from "../operations/update-crawler.operation";
import { CrawlerRepository } from "../repositories/crawler.repository";
import { ICrawlerRepository } from "../repositories/interfaces/crawler.repository.interface";
import { ICrawlerService } from "./crawler.service.interface";

@Injectable()
export class CrawlersService extends CRUDService<Crawler, CreateCrawlerDto, UpdateCrawlerDto> implements ICrawlerService {
	private readonly changeCrawlerStatusOperation: ChangeCrawlerStatusOperation;
	constructor(@Inject(CrawlerRepository) crawlerRepository: ICrawlerRepository) {
		super(crawlerRepository, crawlerJoiSchema);
		this.changeCrawlerStatusOperation = new ChangeCrawlerStatusOperation(crawlerRepository, changeCrawlerStatusJoiSchema);
		this.createOperation = new CreateCrawlerOperation(crawlerRepository, crawlerJoiSchema);
		this.updateOperation = new UpdateCrawlerOperation(crawlerRepository, crawlerJoiSchema);
	}
	activateCrawler(id: string): Promise<Crawler> {
		return this.changeCrawlerStatusOperation.execute({
			id,
			status: true,
		});
	}
	deactivateCrawler(id: string): Promise<Crawler> {
		return this.changeCrawlerStatusOperation.execute({
			id,
			status: false,
		});
	}
}
