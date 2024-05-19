import { publications } from "@/mock/mocks";
import { mockPublication, Publication } from "@/models/Publication";

interface IPublicationService {
	getAll(): Promise<Publication[]>;
	findById(id: string): Promise<Publication | undefined>;
}

class PublicationService implements IPublicationService {
	private readonly mocks: Publication[] = publications;
	async findById(id: string): Promise<Publication | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<Publication[]> {
		return this.mocks;
	}

}

export default new PublicationService();