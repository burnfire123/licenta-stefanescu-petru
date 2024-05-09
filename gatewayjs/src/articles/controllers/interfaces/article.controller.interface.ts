import { ICreateCRUDController } from "../../../generics/controllers/create.crud.controller.interface";
import { IDeleteCRUDController } from "../../../generics/controllers/delete.crud.controller.interface";
import { IFindByIdCRUDController } from "../../../generics/controllers/find-by-id.crud.controller.interface";
import { IGetAllCRUDController } from "../../../generics/controllers/get-all.crud.controller.interface";
import { IUpdateCRUDController } from "../../../generics/controllers/update.crud.controller.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticleController
	extends ICreateCRUDController<Omit<Article, "content"> & { content: string, sentencesCount: number }, CreateArticleDto>,
	IUpdateCRUDController<Omit<Article, "content"> & { content: string, sentencesCount: number }, UpdateArticleDto>,
	IDeleteCRUDController<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IFindByIdCRUDController<Omit<Article, "content"> & { content: string, sentencesCount: number }>,
	IGetAllCRUDController<Omit<Article, "content"> & { content: string, sentencesCount: number }> { }