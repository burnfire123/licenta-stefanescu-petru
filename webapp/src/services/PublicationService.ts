import { CreatePublicationDto } from "@/dtos/CreatePublicationDto";
import { UpdatePublicationDto } from "@/dtos/UpdatePublicationDto";
import { publications } from "@/mock/mocks";
import { Publication } from "@/models/Publication";
import { gateway } from "./Gateway";

interface IPublicationService {
	getAll(token: string): Promise<Publication[]>;
	findById(id: string, token: string): Promise<Publication | undefined>;
	delete(id: string): Promise<Publication | undefined>;
	create(data: CreatePublicationDto, token: string): Promise<Publication | undefined>;
	update(data: UpdatePublicationDto): Promise<Publication | undefined>;
}

class PublicationService implements IPublicationService {
	private readonly gateway = gateway;
	async update(data: UpdatePublicationDto): Promise<Publication | undefined> {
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
	async create(data: CreatePublicationDto, token: string): Promise<Publication | undefined> {
		const result: Publication = await this.gateway.post("/publication", data, token);
		return result;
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
	async findById(id: string, token: string): Promise<Publication | undefined> {
		const result: Publication = await this.gateway.get(`/publication/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<Publication[]> {
		const result: Publication[] = await this.gateway.get("/publication", undefined, token);
		return result;
	}

}

export default new PublicationService();