import { InjectModel } from "@nestjs/mongoose";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "./interfaces/content-filter.repository.interface";
import { Document, Model, Types } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongo.repository";

export class ContentFilterRepository
	extends MongoRepository<
		ContentFilter,
		CreateContentFilterDto,
		UpdateContentFilterDto
	>
	implements IContentFilterRepository {
	constructor(
		@InjectModel(ContentFilter.name)
		contentFilterModel: Model<ContentFilter>,
	) {
		super(contentFilterModel);
	}
	async getContentFiltersGroupedByMatchAction(): Promise<{
		reject: ContentFilter[];
		delete: ContentFilter[];
	}> {
		const [{ items: deleteFilters }, { items: rejectFilters }] =
			await this.model.aggregate([
				{
					$sort: {
						matchAction: 1,
					},
				},
				{
					$group: {
						_id: "$matchAction",
						items: {
							$push: "$$ROOT",
						},
					},
				},
			]);
		return {
			delete: deleteFilters.map(this.getEntityFromDocument),
			reject: rejectFilters.map(this.getEntityFromDocument),
		};
	}
	getEntityFromDocument(
		document: Document<unknown, {}, ContentFilter> &
			ContentFilter & { _id: Types.ObjectId },
	): ContentFilter {
		return {
			id: document.id,
			matchAction: document.matchAction,
			rejectedContent: document.rejectedContent,
			type: document.type,
			value: document.value,
			name: document.name,
		};
	}

	async create(data: CreateContentFilterDto): Promise<ContentFilter> {
		return super.create({
			matchAction: data.matchAction,
			name: data.name,
			type: data.type,
			value: data.value,
		});
	}
	async update(
		id: string,
		data: UpdateContentFilterDto,
	): Promise<ContentFilter> {
		return super.update(id, {
			matchAction: data.matchAction,
			name: data.name,
			type: data.type,
			value: data.value,
		});
	}
}
