import { Controller, Inject } from "@nestjs/common";
import { Article } from "../models/Article";
import { BaseController } from "../presentation/base/base.controller";
import { IArticleService } from "./article.interface";
import { ArticleService } from "./article.service";

@Controller("article")
export class ArticleController
  extends BaseController<Article>
  implements IArticleService
{
  constructor(@Inject(ArticleService) service: IArticleService) {
    super(service);
  }
}
