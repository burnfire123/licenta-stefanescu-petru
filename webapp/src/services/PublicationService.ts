import { CreatePublicationDto } from "@/dtos/CreatePublicationDto";
import { UpdatePublicationDto } from "@/dtos/UpdatePublicationDto";
import { publications } from "@/mock/mocks";
import { Publication } from "@/models/Publication";
import { gateway } from "./Gateway";

interface IPublicationService {
	getAll(token: string): Promise<Publication[]>;
	findById(id: string, token: string): Promise<Publication | undefined>;
	delete(id: string, token: string): Promise<Publication | undefined>;
	create(data: CreatePublicationDto, token: string): Promise<Publication | undefined>;
	update(data: UpdatePublicationDto, token: string): Promise<Publication | undefined>;
}

class PublicationService implements IPublicationService {
	private readonly gateway = gateway;
	async update(data: UpdatePublicationDto, token: string): Promise<Publication | undefined> {
		const result: Publication = await this.gateway.put(`/publication/${data.id}`, data, token);
		return result;
	}
	async create(data: CreatePublicationDto, token: string): Promise<Publication | undefined> {
		const result: Publication = await this.gateway.post("/publication", data, token);
		return result;
	}
	async delete(id: string, token: string): Promise<Publication | undefined> {
		const result: Publication = await this.gateway.delete(`/publication/${id}`, undefined, token);
		return result;
	}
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