import { crawlers } from "@/mock/mocks";
import { Crawler } from "@/models/Crawler";

interface ICrawlerService {
	getAll(): Promise<Crawler[]>;
	findById(id: string): Promise<Crawler | undefined>;
}

class CrawlerService implements ICrawlerService {
	private readonly mocks: Crawler[] = crawlers;
	async findById(id: string): Promise<Crawler | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Crawler[]> {
		return this.mocks;
	}

}

export default new CrawlerService();