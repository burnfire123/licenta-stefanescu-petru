import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateRejectedContentDto } from "../dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "../dto/update-rejected-content.dto";
import { RejectedContent, RejectedContentDocument } from "../entities/rejected-content.entity";
import { IRejectedContentRepository } from "./interfaces/rejected-content.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

export class RejectedContentRepository extends MongoRepository<RejectedContent, RejectedContentDocument, CreateRejectedContentDto, UpdateRejectedContentDto> implements IRejectedContentRepository {
	constructor(@InjectModel(RejectedContent.name) rejectedContentModel: Model<RejectedContent>) {
		super(rejectedContentModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, RejectedContent> & RejectedContent & { _id: Types.ObjectId; }): RejectedContent {
		return {
			id: document.id,
			article: document.article,
			content: document.content,
			rejectionRule: document.rejectionRule,
		}
	}
	async create(data: CreateRejectedContentDto): Promise<RejectedContent> {
		const result = await this.model.create({
			article: data.articleId,
			content: data.content,
			rejectionRule: data.rejectionRuleId,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateRejectedContentDto): Promise<RejectedContent> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				article: data.articleId,
				content: data.content,
				rejectionRule: data.rejectionRuleId,
			}
		});
		return this.getEntityFromDocument(result);
	}
}