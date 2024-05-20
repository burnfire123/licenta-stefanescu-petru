import { CreatePublicationDto } from "@/dtos/CreatePublicationDto";
import { crawlers, publications } from "@/mock/mocks";
import { Publication } from "@/models/Publication";
import { faker } from "@faker-js/faker";

interface IPublicationService {
	getAll(): Promise<Publication[]>;
	findById(id: string): Promise<Publication | undefined>;
	delete(id: string): Promise<Publication | undefined>;
	create(data: CreatePublicationDto): Promise<Publication | undefined>;
}

class PublicationService implements IPublicationService {
	async create(data: CreatePublicationDto): Promise<Publication | undefined> {
		const publication: Publication = {
			...data,
			id: faker.string.uuid(),
			articles: [],
			crawler: crawlers.find(c => c.id === data.crawlerId)!,
		};
		this.mocks.push(publication);
		return publication;
	}
	async delete(id: string): Promise<Publication | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	private readonly mocks: Publication[] = publications;
	async findById(id: string): Promise<Publication | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Publication[]> {
		return this.mocks;
	}

}

export default new PublicationService();