import { Controller, Inject, Param, Patch } from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerService } from "../services/crawler.service.interface";
import { CrawlersService } from "../services/crawlers.service";
import { ICrawlerController } from "./crawler.controller.interface";

@Controller("crawler")
export class CrawlersController
	extends CRUDController<Crawler, WithCurrentUser<CreateCrawlerDto>, WithCurrentUser<UpdateCrawlerDto>>
	implements ICrawlerController {
	service: ICrawlerService;
	constructor(
		@Inject(CrawlersService)
		crawlersService: ICrawlerService
	) {
		super(crawlersService);
	}
	@Patch(":id/activate")
	activateCrawler(@Param("id") id: string): Promise<Crawler> {
		return this.service.activateCrawler(id);
	}
	@Patch(":id/deactivate")
	deactivateCrawler(@Param("id") id: string): Promise<Crawler> {
		return this.service.deactivateCrawler(id);
	}
}
