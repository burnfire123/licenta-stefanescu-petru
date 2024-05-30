import { CreateContentFilterDto } from "@/dtos/CreateContentFilterDto";
import { UpdateContentFilterDto } from "@/dtos/UpdateContentFilterDto";
import { ContentFilter } from "@/models/ContentFilter";
import { gateway } from "./Gateway";

interface IContentFilterService {
	getAll(token: string): Promise<ContentFilter[]>;
	findById(id: string, token: string): Promise<ContentFilter | undefined>;
	delete(id: string, token: string): Promise<ContentFilter | undefined>;
	create(data: CreateContentFilterDto, token: string): Promise<ContentFilter | undefined>;
	update(data: UpdateContentFilterDto, token: string): Promise<ContentFilter | undefined>;
}

class ContentFilterService implements IContentFilterService {
	private readonly gateway = gateway;
	async update(data: UpdateContentFilterDto, token: string): Promise<ContentFilter | undefined> {
		const result: ContentFilter = await this.gateway.put(`/content-filter/${data.id}`, data, token);
		return result;
	}
	async create(data: CreateContentFilterDto, token: string): Promise<ContentFilter | undefined> {
		const result: ContentFilter = await this.gateway.post("/content-filter", data, token);
		return result;
	}
	async delete(id: string, token: string): Promise<ContentFilter | undefined> {
		const result: ContentFilter = await this.gateway.delete(`/content-filter/${id}`, undefined, token);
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