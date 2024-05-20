import { publications } from "@/mock/mocks";
import { Publication } from "@/models/Publication";

interface IPublicationService {
	getAll(): Promise<Publication[]>;
	findById(id: string): Promise<Publication | undefined>;
	delete(id: string): Promise<Publication | undefined>;
}

class PublicationService implements IPublicationService {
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