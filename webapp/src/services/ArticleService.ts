import { articles } from "@/mock/mocks";
import { Article } from "@/models/Article";

interface IArticleService {
	getAll(): Promise<Article[]>;
	findById(id: string): Promise<Article | undefined>;
}

class ArticleService implements IArticleService {
	private readonly mocks: Article[] = articles;
	async findById(id: string): Promise<Article | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Article[]> {
		return this.mocks;
	}

}

export default new ArticleService();