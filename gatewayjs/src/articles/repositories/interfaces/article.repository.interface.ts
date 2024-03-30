import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { IMongoRepository } from "src/src/generics/repositories/interfaces/mongorepository.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article, ArticleDocument } from "../../entities/article.entity";

export interface IArticlesRepository extends IMongoRepository<Article, ArticleDocument, CreateArticleDto, UpdateArticleDto> {
	
}