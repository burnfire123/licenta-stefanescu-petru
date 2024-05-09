import { IDeleteRepository } from "../../../generics/repositories/interfaces/deleterepository.interface";
import { ICreateService } from "../../../generics/services/interfaces/createservice.interface";
import { IFindByIdService } from "../../../generics/services/interfaces/findbyidservice.interface";
import { IGetAllService } from "../../../generics/services/interfaces/getallservice.interface";
import { IUpdateService } from "../../../generics/services/interfaces/updateservice.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticleService
	extends ICreateService<Omit<Article, "content"> & { content: string, sentencesCount: number }, CreateArticleDto>,
	IUpdateService<Omit<Article, "content"> & { content: string, sentencesCount: number }, UpdateArticleDto>,
	IGetAllService<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IFindByIdService<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IDeleteRepository<Omit<Article, "content"> & { content: string, sentencesCount: number }> { }
