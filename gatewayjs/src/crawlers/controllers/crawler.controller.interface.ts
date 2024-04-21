import { ICRUDController } from "../../generics/controllers/crud.controller.interface";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";

export interface ICrawlerController
	extends ICRUDController<
		Crawler,
		WithCurrentUser<CreateCrawlerDto>,
		WithCurrentUser<UpdateCrawlerDto>
	> {
	activateCrawler(id: string): Promise<Crawler>;
	deactivateCrawler(id: string): Promise<Crawler>;
}