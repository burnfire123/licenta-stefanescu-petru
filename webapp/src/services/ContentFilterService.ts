import { contentFilters } from "@/mock/mocks";
import { ContentFilter } from "@/models/ContentFilter";

interface IContentFilterService {
	getAll(): Promise<ContentFilter[]>;
	findById(id: string): Promise<ContentFilter | undefined>;
}

class ContentFilterService implements IContentFilterService {
	private readonly mocks: ContentFilter[] = contentFilters;
	async findById(id: string): Promise<ContentFilter | undefined> {
		return this.mocks.find(p => p.id === id);
	}
	async getAll(): Promise<ContentFilter[]> {
		return this.mocks;
	}

}

export default new ContentFilterService();