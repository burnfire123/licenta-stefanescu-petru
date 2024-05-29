import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";
import { articles, publications } from "@/mock/mocks";
import { Article } from "@/models/Article";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface IArticleService {
	getAll(token: string): Promise<Article[]>;
	findById(id: string, token: string): Promise<Article | undefined>;
	delete(id: string): Promise<Article | undefined>;
	create(data: CreateArticleDto, token: string): Promise<Article | undefined>;
	update(data: UpdateArticleDto): Promise<Article | undefined>;
}

class ArticleService implements IArticleService {
	private readonly gateway = gateway;
	async update(data: UpdateArticleDto): Promise<Article | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === data.id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		for (let i = 0; i < this.mocks.length; i++) {
			const elem = this.mocks[i];
			if (elem.id === data.id) {
				this.mocks[i] = {
					...elem,
					...data,
					content: data.content.split(". "),
				};
			}
		}
		return result;
	}
	async create(data: CreateArticleDto, token: string): Promise<Article | undefined> {
		const result: Article = await this.gateway.post("/article", data, token);
		return result;
	}
	async delete(id: string): Promise<Article | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	async findById(id: string, token: string): Promise<Article | undefined> {
		const result: Article = await this.gateway.get(`/article/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<Article[]> {
		const result: Article[] = await this.gateway.get("/article", undefined, token);
		return result;
	}

}

export default new ArticleService();