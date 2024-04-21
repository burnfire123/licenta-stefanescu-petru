import {
	Controller, Inject,
} from "@nestjs/common";
import { CRUDController } from "../../generics/controllers/crud.controller";
import { CreateArticleDto } from "../dto/create-article.dto";
import { UpdateArticleDto } from "../dto/update-article.dto";
import { Article } from "../entities/article.entity";
import { IArticleService } from "../services/interfaces/article.interface";
import { ArticlesService } from "../services/articles.service";
import { IArticleController } from "./interfaces/article.controller.interface";

@Controller("article")
export class ArticlesController extends CRUDController<Article, CreateArticleDto, UpdateArticleDto> implements IArticleController {
	constructor(@Inject(ArticlesService) articlesService: IArticleService) {
		super(articlesService);
	}
}
