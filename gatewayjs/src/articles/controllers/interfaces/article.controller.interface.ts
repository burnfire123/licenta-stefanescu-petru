import { ICreateCRUDController } from "../../../generics/controllers/create.crud.controller.interface";
import { IDeleteCRUDController } from "../../../generics/controllers/delete.crud.controller.interface";
import { IFindByIdCRUDController } from "../../../generics/controllers/find-by-id.crud.controller.interface";
import { IGetAllCRUDController } from "../../../generics/controllers/get-all.crud.controller.interface";
import { IUpdateCRUDController } from "../../../generics/controllers/update.crud.controller.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { SearchContentDto } from "../../dto/search-content.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticleController
	extends ICreateCRUDController<Article & { sentencesCount: number }, CreateArticleDto>,
	IUpdateCRUDController<Article & { sentencesCount: number }, UpdateArticleDto>,
	IDeleteCRUDController<Article & { sentencesCount: number }>,
	IFindByIdCRUDController<Article & { sentencesCount: number }>,
	IGetAllCRUDController<Article & { sentencesCount: number }> {
	searchContent(payload: SearchContentDto): Promise<Article[]>;
}