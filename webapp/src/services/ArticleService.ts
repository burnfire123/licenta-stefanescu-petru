import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";
import { Article } from "@/models/Article";
import { gateway } from "./Gateway";
import { Publication } from "@/models/Publication";
import { SearchContentDto } from "@/dtos/SearchContentDto";

interface IArticleService {
	getAll(token: string): Promise<Article[]>;
	findById(id: string, token: string): Promise<Article | undefined>;
	delete(id: string, token: string): Promise<Article | undefined>;
	create(data: CreateArticleDto, token: string): Promise<Article | undefined>;
	update(data: UpdateArticleDto, token: string): Promise<Article | undefined>;
}

class ArticleService implements IArticleService {
	private readonly gateway = gateway;
	async update(data: UpdateArticleDto, token: string): Promise<Article | undefined> {
		const result: Omit<Article, "publication"> & { Publication: Publication } = await this.gateway.put(`/article/${data.id}`, data, token);
		return {
			...result,
			publication: result.Publication
		};
	}
	async create(data: CreateArticleDto, token: string): Promise<Article | undefined> {
		const result: Omit<Article, "publication"> & { Publication: Publication } = await this.gateway.post("/article", data, token);
		return {
			...result,
			publication: result.Publication
		};
	}
	async delete(id: string, token: string): Promise<Article | undefined> {
		const result: Omit<Article, "publication"> & { Publication: Publication } = await this.gateway.delete(`/article/${id}`, undefined, token);
		return {
			...result,
			publication: result.Publication
		};
	}
	async findById(id: string, token: string): Promise<Article | undefined> {
		const result: Omit<Article, "publication"> & { Publication: Publication } = await this.gateway.get(`/article/${id}`, undefined, token);
		return {
			...result,
			publication: result.Publication
		};
	}
	async getAll(token: string): Promise<Article[]> {
		const result: (Omit<Article, "publication"> & { Publication: Publication })[] = await this.gateway.get("/article", undefined, token);
		return result.map(article => {
			return {
				...article,
				publication: article.Publication
			};
		});
	}
	async searchContent(payload: SearchContentDto, token: string): Promise<Article[]> {
		const result: (Omit<Article, "publication"> & { Publication: Publication })[] = await this.gateway.post("/article/searchContent", payload, token);
		return result.map(article => {
			return {
				...article,
				publication: article.Publication
			};
		});
	}
}

export default new ArticleService();