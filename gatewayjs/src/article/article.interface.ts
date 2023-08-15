import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Article } from "src/models/Article";

export interface IArticleService extends ICRUDService<Article> {}
