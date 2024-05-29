import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { crawlers, users } from "@/mock/mocks";
import { Crawler } from "@/models/Crawler";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface ICrawlerService {
	getAll(token: string): Promise<Crawler[]>;
	findById(id: string, token: string): Promise<Crawler | undefined>;
	delete(id: string, token: string): Promise<Crawler | undefined>;
	create(data: CreateCrawlerDto, token: string): Promise<Crawler | undefined>;
	update(data: UpdateCrawlerDto, token: string): Promise<Crawler | undefined>;
}

class CrawlerService implements ICrawlerService {
	private readonly gateway = gateway;
	async update(data: UpdateCrawlerDto, token: string): Promise<Crawler | undefined> {
		const result: Crawler = await this.gateway.put(`/crawler/${data.id}`, data, token);
		return result;
	}
	async create(data: CreateCrawlerDto, token: string): Promise<Crawler | undefined> {
		const result: Crawler = await this.gateway.post("/crawler", data, token);
		return result;
	}
	async delete(id: string, token: string): Promise<Crawler | undefined> {
		const result: Crawler = await this.gateway.delete(`/crawler/${id}`, undefined, token);
		return result;
	}
	async findById(id: string, token: string): Promise<Crawler | undefined> {
		const result: Crawler = await this.gateway.get(`/crawler/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<Crawler[]> {
		const result: Crawler[] = await this.gateway.get("/crawler", undefined, token);
		return result;
	}

}

export default new CrawlerService();