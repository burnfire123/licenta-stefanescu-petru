import { CreateContentFilterDto } from "@/dtos/CreateContentFilterDto";
import { UpdateContentFilterDto } from "@/dtos/UpdateContentFilterDto";
import { ContentFilter } from "@/models/ContentFilter";
import { faker } from "@faker-js/faker";
import { gateway } from "./Gateway";

interface IContentFilterService {
	getAll(token: string): Promise<ContentFilter[]>;
	findById(id: string, token: string): Promise<ContentFilter | undefined>;
	delete(id: string): Promise<ContentFilter | undefined>;
	create(data: CreateContentFilterDto, token: string): Promise<ContentFilter | undefined>;
	update(data: UpdateContentFilterDto): Promise<ContentFilter | undefined>;
}

class ContentFilterService implements IContentFilterService {
	private readonly gateway = gateway;
	async update(data: UpdateContentFilterDto): Promise<ContentFilter | undefined> {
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
	async create(data: CreateContentFilterDto, token: string): Promise<ContentFilter | undefined> {
		const result: ContentFilter = await this.gateway.post("/content-filter", data, token);
		return result;
	}
	async delete(id: string): Promise<ContentFilter | undefined> {
		const index = this.mocks.findIndex(elem => elem.id === id);
		if (index === -1) {
			return;
		}
		const result = this.mocks.at(index);
		this.mocks.splice(index, 1);
		return result;
	}
	async findById(id: string, token: string): Promise<ContentFilter | undefined> {
		const result: ContentFilter = await this.gateway.get(`/content-filter/${id}`, undefined, token);
		return result;
	}
	async getAll(token: string): Promise<ContentFilter[]> {
		const result: ContentFilter[] = await this.gateway.get("/content-filter", undefined, token);
		return result;
	}

}

export default new ContentFilterService();