import { ICountAllRepository } from "../../../generics/repositories/interfaces/countallrepository.interface";
import { ICRUDRepository } from "../../../generics/repositories/interfaces/crudrepository.interface";
import { WithCurrentUser } from "../../../users/entities/with-current-user.entity";
import { CreateCrawlerDto } from "../../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../../dto/update-crawler.dto";
import { Crawler } from "../../entities/crawler.entity";

export interface ICrawlerRepository
	extends ICRUDRepository<Crawler, WithCurrentUser<CreateCrawlerDto>, WithCurrentUser<UpdateCrawlerDto>>, ICountAllRepository {
	updateCrawlerStatus(crawlerId: string, status: boolean): Promise<Crawler>;
}
