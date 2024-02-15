import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Article, ArticleDocument } from "../models/article";
import { ArticleDTO } from "../models/article/dto";

export interface IArticleService extends ICRUDService<Article, ArticleDocument, ArticleDTO> {}
