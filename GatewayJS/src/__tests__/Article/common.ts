import { Article } from "../../models/Article";
import { EntityName } from "../../models/EntityName";
import { ArticleService, IArticleService } from "../../services/ArticleService";
import { mockArticle } from "../utils";

export const entityName: EntityName = "article";
export type Entity = Article;
export type ServiceInterface = IArticleService;
export const ServiceImpl = ArticleService;
export const collections: EntityName[] = [entityName, "publication", "crawler"];
export const mockEntity = mockArticle;