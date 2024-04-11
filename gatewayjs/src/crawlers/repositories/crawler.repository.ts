import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateCrawlerDto } from "../dto/create-crawler.dto";
import { UpdateCrawlerDto } from "../dto/update-crawler.dto";
import { Crawler } from "../entities/crawler.entity";
import { ICrawlerRepository } from "./interfaces/crawler.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongo.repository";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";

export class CrawlerRepository
	extends MongoRepository<Crawler, CreateCrawlerDto, UpdateCrawlerDto>
	implements ICrawlerRepository {
	constructor(@InjectModel(Crawler.name) crawlerModel: Model<Crawler>) {
		super(crawlerModel);
	}
	async updateCrawlerStatus(crawlerId: string, status: boolean): Promise<Crawler> {
		return this.model.findByIdAndUpdate(crawlerId, {
			$set: {
				active: status
			}
		});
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
	async create(data: WithCurrentUser<CreateCrawlerDto>): Promise<Crawler> {
		const result = await this.model.create({
			active: data.active,
			configs: data.configs,
			type: data.type,
			user: data.currentUser.id,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: WithCurrentUser<UpdateCrawlerDto>): Promise<Crawler> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				configs: data.configs,
				type: data.type,
				user: data.currentUser.id,
			},
		});
		return this.getEntityFromDocument(result);
	}
}
