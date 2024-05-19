import { publications } from "@/mock/mocks";
import { mockPublication, Publication } from "@/models/Publication";

interface IPublicationService {
	getAll(): Promise<Publication[]>;
}

class PublicationService implements IPublicationService {
	private readonly mocks: Publication[] = publications;
	constructor() {
	}
	async getAll(): Promise<Publication[]> {
		return this.mocks;
	}

}

export default new PublicationService();