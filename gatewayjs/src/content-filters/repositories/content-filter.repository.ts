import { Inject, Injectable } from "@nestjs/common";
import { $Enums } from "@prisma/client";
import { DatabaseService } from "../../database/database.service";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "./interfaces/content-filter.repository.interface";

@Injectable()
export class ContentFilterRepository
	implements IContentFilterRepository {
	constructor(
		@Inject(DatabaseService)
		private readonly databaseService: DatabaseService,
	) {
	}
	findById(id: string): Promise<{ id: string; name: string; type: $Enums.ContentFilterType; value: string; matchAction: $Enums.ContentFilterMatchAction; }> {
		return this.databaseService.contentFilter.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<{ id: string; name: string; type: $Enums.ContentFilterType; value: string; matchAction: $Enums.ContentFilterMatchAction; }[]> {
		return this.databaseService.contentFilter.findMany();
	}
	delete(id: string): Promise<ContentFilter> {
		return this.databaseService.contentFilter.delete({
			where: {
				id
			},
		});
	}
	async getContentFiltersGroupedByMatchAction(): Promise<{
		reject: ContentFilter[];
		delete: ContentFilter[];
	}> {
		const deleteFilters = await this.databaseService.contentFilter.findMany({
			where: {
				matchAction: "delete"
			}
		});
		const rejectFilters = await this.databaseService.contentFilter.findMany({
			where: {
				matchAction: "reject"
			}
		});
		return {
			delete: deleteFilters,
			reject: rejectFilters,
		};
	}

	async create(data: CreateContentFilterDto): Promise<ContentFilter> {
		return this.databaseService.contentFilter.create({
			data: {
				matchAction: data.matchAction,
				name: data.name,
				type: data.type,
				value: data.value,
			}
		});
	}
	async update(
		id: string,
		data: UpdateContentFilterDto,
	): Promise<ContentFilter> {
		return this.databaseService.contentFilter.update({
			where: {
				id
			},
			data: {
				matchAction: data.matchAction,
				name: data.name,
				type: data.type,
				value: data.value,
			}
		});
	}
}
