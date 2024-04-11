import { Inject, Injectable } from "@nestjs/common";
import EventEmitter from "events";
import EventEmittingService from "../../generics/services/wrappers/event-emitting.service";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticleService } from "./interfaces/article.interface";
import { ArticlesService } from "./articles.service";

@Injectable()
export class EventEmittingArticleService
	extends EventEmittingService<Article, CreateArticleDto, UpdateArticleDto>
	implements IArticleService {
	service: IArticleService;
	constructor(
		@Inject(ArticlesService) service: ArticlesService,
		@Inject("learnerEventEmitter") eventEmitter: EventEmitter,
	) {
		super(service, eventEmitter, Article.name);
	}
}
