import { ICountAllRepository } from "src/src/generics/repositories/interfaces/countallrepository.interface";
import { ICreateRepository } from "../../../generics/repositories/interfaces/createrepository.interface";
import { IDeleteRepository } from "../../../generics/repositories/interfaces/deleterepository.interface";
import { IFindByIdRepository } from "../../../generics/repositories/interfaces/findbyidrepository.interface";
import { IGetAllRepository } from "../../../generics/repositories/interfaces/getallrepository.interface";
import { IUpdateRepository } from "../../../generics/repositories/interfaces/updaterepository.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticlesRepository
	extends ICreateRepository<CreateArticleDto, Article>,
	IUpdateRepository<UpdateArticleDto, Article>,
	IGetAllRepository<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IFindByIdRepository<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IDeleteRepository<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	ICountAllRepository {
	getArticlesWithSeparatedContent(): Promise<Article[]>;
	getArticleWithSeparatedContentById(id: string): Promise<Article>;
}
