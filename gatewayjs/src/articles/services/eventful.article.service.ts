import { Inject, Injectable } from "@nestjs/common";
import { IArticleService } from "./interfaces/article.interface";
import { ArticlesService } from "./articles.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { EventEmitter2 } from "@nestjs/event-emitter";
import { EVENT_NAMES } from "../../events/event-names";
import { SearchContentDto } from "../dto/search-content.dto";

@Injectable()
export class EventfulArticleService
	implements IArticleService {
	constructor(
		@Inject(ArticlesService) private readonly service: ArticlesService,
		@Inject(EventEmitter2) private readonly eventEmitter: EventEmitter2,
	) {
	}
	searchContent(payload: SearchContentDto): Promise<Article[]> {
		return this.service.searchContent(payload);
	}
	async create(data: CreateArticleDto): Promise<Article & { sentencesCount: number }> {
		const result = await this.service.create(data);
		this.eventEmitter.emit(EVENT_NAMES.ARTICLE.CREATE, {
			payload: result,
		});
		return result;
	}
	async update(id: string, data: UpdateArticleDto): Promise<Article & { sentencesCount: number }> {
		const result = await this.service.update(id, data);
		this.eventEmitter.emit(EVENT_NAMES.ARTICLE.UPDATE, {
			payload: result,
		});
		return result;
	}
	getAll(): Promise<(Article & { sentencesCount: number })[]> {
		return this.service.getAll();
	}
	findById(id: string): Promise<Article & { sentencesCount: number }> {
		return this.service.findById(id);
	}
	async delete(id: string): Promise<Article & { sentencesCount: number }> {
		const result = await this.service.delete(id);
		this.eventEmitter.emit(EVENT_NAMES.ARTICLE.DELETE, {
			payload: result,
		});
		return result;
	}
}
