import { Inject, Injectable } from "@nestjs/common";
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
	countAll(): Promise<number> {
		return this.databaseService.contentFilter.count();
	}
	async increaseUsageCounter(ruleId: string, value: number): Promise<void> {
		const rule = await this.findById(ruleId);
		await this.update(ruleId, {
			usageCounter: rule.usageCounter + value,
		});
	}
	findById(id: string): Promise<ContentFilter> {
		return this.databaseService.contentFilter.findFirst({
			where: {
				id
			},
			include: {
				rejectedContent: true,
			}
		});
	}
	getAll(): Promise<ContentFilter[]> {
		return this.databaseService.contentFilter.findMany({
			include: {
				rejectedContent: true,
			}
		});
	}
	delete(id: string): Promise<ContentFilter> {
		return this.databaseService.contentFilter.delete({
			where: {
				id
			},
			include: {
				rejectedContent: true,
			}
		});
	}
	async getContentFiltersGroupedByMatchAction(): Promise<{
		reject: Omit<ContentFilter, "rejectedContent">[];
		delete: Omit<ContentFilter, "rejectedContent">[];
	}> {
		const deleteFilters = await this.databaseService.contentFilter.findMany({
			where: {
				matchAction: "delete"
			},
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
			},
			include: {
				rejectedContent: true,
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
				usageCounter: data.usageCounter,
			},
			include: {
				rejectedContent: true,
			}
		});
	}
}
