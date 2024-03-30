import { Inject, Injectable } from "@nestjs/common";
import EventEmitter from "events";
import EmitEventServiceDecorator from "../../generics/services/wrappers/EmitEventServiceDecorator";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticleService } from "./article.interface";
import { ArticlesService } from "./articles.service";

@Injectable()
export class EventEmittingArticleService
  extends EmitEventServiceDecorator<Article, CreateArticleDto, UpdateArticleDto>
  implements IArticleService
{
  service: IArticleService;
  constructor(
    @Inject(ArticlesService) service: ArticlesService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter, Article.name);
  }
}