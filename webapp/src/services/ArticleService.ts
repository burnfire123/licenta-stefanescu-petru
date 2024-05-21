import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";
import { articles, publications } from "@/mock/mocks";
import { Article } from "@/models/Article";
import { faker } from "@faker-js/faker";

interface IArticleService {
	getAll(): Promise<Article[]>;
	findById(id: string): Promise<Article | undefined>;
	delete(id: string): Promise<Article | undefined>;
	create(data: CreateArticleDto): Promise<Article | undefined>;
	update(data: UpdateArticleDto): Promise<Article | undefined>;
}

class ArticleService implements IArticleService {
	private readonly mocks: Article[] = articles;
	async update(data: UpdateArticleDto): Promise<Article | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === data.id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.map(elem => {
			if (elem.id === data.id) {
				return {
					...elem,
					...data,
				};
			}
			return elem;
		});
		return result;
	}
	async create(data: CreateArticleDto): Promise<Article | undefined> {
		const content = data.content.split(". ");
		const article: Article = {
			...data,
			id: faker.string.uuid(),
			publication: publications.find(p => p.id === data.publicationId)!,
			sentencesCount: content.length,
			content
		};
		this.mocks.push(article);
		return article;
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
	async findById(id: string): Promise<Article | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Article[]> {
		return this.mocks;
	}

}

export default new ArticleService();