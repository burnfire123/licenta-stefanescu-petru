import { InjectModel } from "@nestjs/mongoose";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import { IContentFilterRepository } from "./interfaces/content-filter.repository.interface";
import { Document, Model, Types } from "mongoose";
import { NotFoundException } from "@nestjs/common";

export class ContentFilterRepository implements IContentFilterRepository {
	constructor(@InjectModel(ContentFilter.name) private contentFilterModel: Model<ContentFilter>) { }
	getEntityFromDocument(document: Document<unknown, {}, ContentFilter> & ContentFilter & { _id: Types.ObjectId; }): ContentFilter {
		return {
			id: document.id,
			matchAction: document.matchAction,
			rejectedContent: document.rejectedContent,
			type: document.type,
			value: document.value,
			name: document.name
		}
	}

	async create(data: CreateContentFilterDto): Promise<ContentFilter> {
		const result = await this.contentFilterModel.create({
			matchAction: data.matchAction,
			name: data.name,
			type: data.type,
			value: data.value,
		});

		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateContentFilterDto): Promise<ContentFilter> {
		const result = await this.contentFilterModel.findByIdAndUpdate(id, {
			$set: {
				matchAction: data.matchAction,
				name: data.name,
				type: data.type,
				value: data.value,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<ContentFilter> {
		if (!id) {
			throw new NotFoundException({
				id,
			});
		}
		const result = await this.contentFilterModel.findById(id);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<ContentFilter[]> {
		const result = await this.contentFilterModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<ContentFilter> {
		const result = await this.findById(id);
		await this.contentFilterModel.findByIdAndDelete(id);
		return result;
	}

}