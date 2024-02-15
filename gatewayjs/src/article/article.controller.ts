import { Controller, Inject } from "@nestjs/common";
import { Article, ArticleDocument } from "../models/article";
import { ArticleDTO } from "../models/article/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IArticleService } from "./article.interface";
import { EventEmittingArticleService } from "./article.service";

export interface IArticleController extends IBaseController<Article, ArticleDocument, ArticleDTO> {

}

@Controller("article")
export class ArticleController
  extends BaseController<Article, ArticleDocument, ArticleDTO>
  implements IArticleService
{
  constructor(@Inject(EventEmittingArticleService) service: IArticleService) {
    super(service);
  }
}
