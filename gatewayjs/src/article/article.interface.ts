import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Article } from "../models/Article";

export interface IArticleService extends ICRUDService<Article> {}
