import { IDeleteRepository } from "../../../generics/repositories/interfaces/deleterepository.interface";
import { ICreateService } from "../../../generics/services/interfaces/createservice.interface";
import { IFindByIdService } from "../../../generics/services/interfaces/findbyidservice.interface";
import { IGetAllService } from "../../../generics/services/interfaces/getallservice.interface";
import { IUpdateService } from "../../../generics/services/interfaces/updateservice.interface";
import { CreateArticleDto } from "../../dto/create-article.dto";
import { SearchContentDto } from "../../dto/search-content.dto";
import { UpdateArticleDto } from "../../dto/update-article.dto";
import { Article } from "../../entities/article.entity";

export interface IArticleService
	extends ICreateService<Article & { sentencesCount: number }, CreateArticleDto>,
	IUpdateService<Article & { sentencesCount: number }, UpdateArticleDto>,
	IGetAllService<Article & { sentencesCount: number }>,
	IFindByIdService<Article & { sentencesCount: number }>,
	IDeleteRepository<Article & { sentencesCount: number }> {
	searchContent(payload: SearchContentDto): Promise<Article[]>;
}
