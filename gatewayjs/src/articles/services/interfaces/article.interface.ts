import { ICRUDService } from "../../../generics/services/interfaces/crudservice.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticleService
	extends ICRUDService<Article, CreateArticleDto, UpdateArticleDto> { }
