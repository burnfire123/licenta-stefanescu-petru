import { Controller, Inject } from "@nestjs/common";
import { ArticleDocument } from "../models/article";
import { ArticleDTO } from "../models/article/dto";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { IArticleService } from "./article.interface";
import { EventEmittingArticleService } from "./article.service";

export interface IArticleController extends IBaseController<ArticleDocument, ArticleDTO> {

}

@Controller("article")
export class ArticleController
  extends BaseController<ArticleDocument, ArticleDTO>
  implements IArticleService
{
  constructor(@Inject(EventEmittingArticleService) service: IArticleService) {
    super(service);
  }
}
