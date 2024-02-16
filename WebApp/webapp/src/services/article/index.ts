import { Article, ArticleDTO } from "../../models/Article";
import { CRUDService } from "../CRUDService";
import { ICRUDService } from "../CRUDService/ICRUDService";

export interface IArticleService extends ICRUDService<Article, ArticleDTO> {
	
}

export class ArticleService extends CRUDService<Article, ArticleDTO> implements IArticleService {
	constructor() {
		super("article");
	}
}

export default new ArticleService();