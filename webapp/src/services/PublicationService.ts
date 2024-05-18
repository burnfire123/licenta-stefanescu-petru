import { mockPublication, Publication } from "@/models/Publication";

interface IPublicationService {
	getAll(): Promise<Publication[]>;
}

class PublicationService implements IPublicationService {
	private readonly mocks: Publication[] = [];
	constructor() {
		for (let i = 0; i < 100; i++) {
			this.mocks.push(mockPublication());
		}
	}
	async getAll(): Promise<Publication[]> {
		return this.mocks;
	}

}

export default new PublicationService();