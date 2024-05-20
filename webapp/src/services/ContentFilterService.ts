import { contentFilters } from "@/mock/mocks";
import { ContentFilter } from "@/models/ContentFilter";

interface IContentFilterService {
	getAll(): Promise<ContentFilter[]>;
	findById(id: string): Promise<ContentFilter | undefined>;
	delete(id: string): Promise<ContentFilter | undefined>;
}

class ContentFilterService implements IContentFilterService {
	private readonly mocks: ContentFilter[] = contentFilters;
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