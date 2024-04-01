import { ICRUDRepository } from "src/src/generics/repositories/interfaces/crudrepository.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticlesRepository
  extends ICRUDRepository<
    Article,
    CreateArticleDto,
    UpdateArticleDto
  > { }
