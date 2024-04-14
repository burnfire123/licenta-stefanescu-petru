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
	findById(id: string): Promise<Crawler> {
		return this.databaseService.crawler.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<Crawler[]> {
		throw new Error("Method not implemented.");
	}
	delete(id: string): Promise<Crawler> {
		throw new Error("Method not implemented.");
	}
	async updateCrawlerStatus(crawlerId: string, status: boolean): Promise<Crawler> {
		return this.databaseService.crawler.update({
			where: {
				id: crawlerId,
			},
			data: {
				active: status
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
		});
		return result;
	}
}
