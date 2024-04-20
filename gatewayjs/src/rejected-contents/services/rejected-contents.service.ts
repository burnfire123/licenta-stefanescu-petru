import { Inject, Injectable } from "@nestjs/common";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import DeleteOperation from "../../generics/operations/crud/delete.operation";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import GetAllOperation from "../../generics/operations/crud/get-all.operation";
import { RejectedContent } from "../entities/rejected-content.entity";
import RevertRejectedContentOperation from "../operations/revert-rejected-content.operation";
import { IRejectedContentRepository } from "../repositories/interfaces/rejected-content.repository.interface";
import { RejectedContentRepository } from "../repositories/rejected-content.repository";
import { IRejectedContentService } from "./rejected-content.service.interface";

@Injectable()
export class RejectedContentService implements IRejectedContentService {
	async revertRejectedContent(id: string): Promise<RejectedContent> {
		return this.revertRejectedContentOperation.execute(id);
	}
	private readonly revertRejectedContentOperation: RevertRejectedContentOperation;
	private readonly findRejectedContentByIdOperation: FindByIdOperation<RejectedContent>;
	private readonly getAllRejectedContentOperation: GetAllOperation<RejectedContent>;
	private readonly deleteRejectedContentOperation: DeleteOperation<RejectedContent>;
	constructor(
		@Inject(RejectedContentRepository)
		rejectedContentRepository: IRejectedContentRepository,
		@Inject(ArticlesRepository)
		articleRepository: IArticlesRepository,
	) {
		this.revertRejectedContentOperation = new RevertRejectedContentOperation(rejectedContentRepository, articleRepository);
		this.findRejectedContentByIdOperation = new FindByIdOperation(rejectedContentRepository);
		this.getAllRejectedContentOperation = new GetAllOperation(rejectedContentRepository);
		this.deleteRejectedContentOperation = new DeleteOperation(rejectedContentRepository);
	}
	findById(id: string): Promise<RejectedContent> {
		return this.findRejectedContentByIdOperation.execute(id);
	}
	getAll(): Promise<RejectedContent[]> {
		return this.getAllRejectedContentOperation.execute();
	}
	delete(id: string): Promise<RejectedContent> {
		return this.deleteRejectedContentOperation.execute(id);
	}
}
