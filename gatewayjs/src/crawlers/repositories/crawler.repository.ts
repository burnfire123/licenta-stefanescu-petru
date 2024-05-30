import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "./interfaces/crawler.repository.interface";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";
import { DatabaseService } from "../../database/database.service";
import { Inject, Injectable } from "@nestjs/common";

@Injectable()
export class CrawlerRepository
	implements ICrawlerRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {

	}
	countAll(): Promise<number> {
		return this.databaseService.crawler.count();
	}
	findById(id: string): Promise<Crawler> {
		return this.databaseService.crawler.findFirst({
			where: {
				id
			},
			include: {
				User: true,
				publications: true,
			}
		});
	}
	getAll(): Promise<Crawler[]> {
		return this.databaseService.crawler.findMany({
			include: {
				User: true,
				publications: true,
			}
		});
	}
	delete(id: string): Promise<Crawler> {
		return this.databaseService.crawler.delete({
			where: {
				id
			},
			include: {
				User: true,
				publications: true,
			}
		});
	}
	async updateCrawlerStatus(crawlerId: string, status: boolean): Promise<Crawler> {
		return this.databaseService.crawler.update({
			where: {
				id: crawlerId,
			},
			data: {
				active: status
			},
			include: {
				User: true,
				publications: true,
			}
		})
	};

	async create(data: WithCurrentUser<CreateCrawlerDto>): Promise<Crawler> {
		const result = await this.databaseService.crawler.create({
			data: {
				active: data.active,
				configs: data.configs,
				type: data.type,
				userId: data.currentUser.id,
			},
			include: {
				User: true,
				publications: true,
			}
		});
		return result;
	}
	async update(id: string, data: WithCurrentUser<UpdateCrawlerDto>): Promise<Crawler> {
		const result = await this.databaseService.crawler.update({
			where: {
				id
			},
			data: {
				active: data.active,
				configs: data.configs,
				type: data.type,
				userId: data.currentUser.id,
			},
			include: {
				User: true,
				publications: true,
			}
		});
		return result;
	}
}
