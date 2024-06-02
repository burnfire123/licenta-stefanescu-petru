import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { Crawler } from "@/models/Crawler";
import { gateway } from "./Gateway";
import { User } from "@/models/User";

interface ICrawlerService {
	getAll(token: string): Promise<Crawler[]>;
	findById(id: string, token: string): Promise<Crawler>;
	delete(id: string, token: string): Promise<Crawler>;
	create(data: CreateCrawlerDto, token: string): Promise<Crawler>;
	update(data: UpdateCrawlerDto, token: string): Promise<Crawler>;
}

class CrawlerService implements ICrawlerService {
	private readonly gateway = gateway;
	async update(data: UpdateCrawlerDto, token: string): Promise<Crawler> {
		const result: Omit<Crawler, "user"> & { User: User } = await this.gateway.put(`/crawler/${data.id}`, data, token);
		return {
			...result,
			user: result.User
		};
	}
	async create(data: CreateCrawlerDto, token: string): Promise<Crawler> {
		const result: Omit<Crawler, "user"> & { User: User } = await this.gateway.post("/crawler", data, token);
		return {
			...result,
			user: result.User
		};
	}
	async delete(id: string, token: string): Promise<Crawler> {
		const result: Omit<Crawler, "user"> & { User: User } = await this.gateway.delete(`/crawler/${id}`, undefined, token);
		return {
			...result,
			user: result.User
		};
	}
	async findById(id: string, token: string): Promise<Crawler> {
		const result: Omit<Crawler, "user"> & { User: User } = await this.gateway.get(`/crawler/${id}`, undefined, token);
		return {
			...result,
			user: result.User
		};
	}
	async getAll(token: string): Promise<Crawler[]> {
		const result: (Omit<Crawler, "user"> & { User: User })[] = await this.gateway.get("/crawler", undefined, token);
		return result.map(res => {
			return {
				...res,
				user: res.User
			};
		});
	}

}

export default new CrawlerService();