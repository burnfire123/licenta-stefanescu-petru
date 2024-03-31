import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRejectedContentDto } from "../dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "../dto/update-rejected-content.dto";
import { RejectedContent } from "../entities/rejected-content.entity";
import { IRejectedContentRepository } from "./interfaces/rejected-content.repository.interface";
import { Model } from "mongoose";

export class RejectedContentRepository implements IRejectedContentRepository {
	constructor(@InjectModel(RejectedContent.name) private rejectedContentModel: Model<RejectedContent>) { }
	getEntityFromDocument(document: Document<unknown, {}, RejectedContent> & RejectedContent & { _id: Types.ObjectId; }): RejectedContent {
		return {
			id: document.id,
			article: document.article,
			content: document.content,
			rejectionRule: document.rejectionRule,
		}
	}
	async create(data: CreateRejectedContentDto): Promise<RejectedContent> {
		const result = await this.rejectedContentModel.create({
			article: data.articleId,
			content: data.content,
			rejectionRule: data.rejectionRuleId,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateRejectedContentDto): Promise<RejectedContent> {
		const result = await this.rejectedContentModel.findByIdAndUpdate(id, {
			$set: {
				article: data.articleId,
				content: data.content,
				rejectionRule: data.rejectionRuleId,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<RejectedContent> {
		const result = await this.rejectedContentModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<RejectedContent[]> {
		const result = await this.rejectedContentModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<RejectedContent> {
		const result = await this.rejectedContentModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}