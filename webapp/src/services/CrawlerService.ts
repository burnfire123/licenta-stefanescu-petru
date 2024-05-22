import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { crawlers, users } from "@/mock/mocks";
import { Crawler } from "@/models/Crawler";
import { faker } from "@faker-js/faker";

interface ICrawlerService {
	getAll(): Promise<Crawler[]>;
	findById(id: string): Promise<Crawler | undefined>;
	delete(id: string): Promise<Crawler | undefined>;
	create(data: CreateCrawlerDto): Promise<Crawler | undefined>;
	update(data: UpdateCrawlerDto): Promise<Crawler | undefined>;
}

class CrawlerService implements ICrawlerService {
	private readonly mocks: Crawler[] = crawlers;
	async update(data: UpdateCrawlerDto): Promise<Crawler | undefined> {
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
				};
			}
		}
		return result;
	}
	async create(data: CreateCrawlerDto): Promise<Crawler | undefined> {
		const crawler: Crawler = {
			...data,
			id: faker.string.uuid(),
			publications: [],
			active: data.active ?? true,
			configs: data.configs ?? {},
			user: faker.helpers.arrayElement(users),
		};
		this.mocks.push(crawler);
		return crawler;
	}
	async delete(id: string): Promise<Crawler | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	async findById(id: string): Promise<Crawler | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Crawler[]> {
		return this.mocks;
	}

}

export default new CrawlerService();