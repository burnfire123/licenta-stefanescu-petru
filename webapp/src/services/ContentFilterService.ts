import { CreateContentFilterDto } from "@/dtos/CreateContentFilterDto";
import { UpdateContentFilterDto } from "@/dtos/UpdateContentFilterDto";
import { contentFilters } from "@/mock/mocks";
import { ContentFilter } from "@/models/ContentFilter";
import { faker } from "@faker-js/faker";

interface IContentFilterService {
	getAll(): Promise<ContentFilter[]>;
	findById(id: string): Promise<ContentFilter | undefined>;
	delete(id: string): Promise<ContentFilter | undefined>;
	create(data: CreateContentFilterDto): Promise<ContentFilter | undefined>;
	update(data: UpdateContentFilterDto): Promise<ContentFilter | undefined>;
}

class ContentFilterService implements IContentFilterService {
	private readonly mocks: ContentFilter[] = contentFilters;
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
	async create(data: CreateContentFilterDto): Promise<ContentFilter | undefined> {
		const contentFilter: ContentFilter = {
			...data,
			id: faker.string.uuid(),
			usageCounter: 0,
		};
		this.mocks.push(contentFilter);
		return contentFilter;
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
	async findById(id: string): Promise<ContentFilter | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<ContentFilter[]> {
		return this.mocks;
	}

}

export default new ContentFilterService();