import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateRejectedContentDto } from "../dto/create-rejected-content.dto";
import { UpdateRejectedContentDto } from "../dto/update-rejected-content.dto";
import { RejectedContent } from "../entities/rejected-content.entity";
import { IRejectedContentRepository } from "./interfaces/rejected-content.repository.interface";

@Injectable()
export class RejectedContentRepository
	implements IRejectedContentRepository {
	constructor(
		@Inject(DatabaseService) private readonly databaseService: DatabaseService,
	) {

	}
	findById(id: string): Promise<RejectedContent> {
		return this.databaseService.rejectedContent.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<RejectedContent[]> {
		return this.databaseService.rejectedContent.findMany();
	}
	delete(id: string): Promise<RejectedContent> {
		return this.databaseService.rejectedContent.delete({
			where: {
				id
			}
		});
	}
	async create(data: CreateRejectedContentDto): Promise<RejectedContent> {
		const result = await this.databaseService.rejectedContent.create({
			data: {
				articleId: data.articleId,
				content: data.content,
				contentFilterId: data.rejectionRuleId,
			}
		});
		return result;
	}
	async update(
		id: string,
		data: UpdateRejectedContentDto,
	): Promise<RejectedContent> {
		const result = await this.databaseService.rejectedContent.update({
			where: {
				id
			},
			data: {
				articleId: data.articleId,
				content: data.content,
				contentFilterId: data.rejectionRuleId,
			}
		});
		return result;
	}
}
