import { Inject, Injectable } from "@nestjs/common";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import CRUDService from "../../generics/services/crud.service";
import { IRejectedContentRepository } from "../../rejected-contents/repositories/interfaces/rejected-content.repository.interface";
import { RejectedContentRepository } from "../../rejected-contents/repositories/rejected-content.repository";
import { applyFilterJoiSchema } from "../schemas/joi/apply-filter.joi.schema";
import { contentFilterJoiSchema } from "../schemas/joi/content-filter.joi.schema";
import { CreateContentFilterDto } from "../dto/create-content-filter.dto";
import { UpdateContentFilterDto } from "../dto/update-content-filter.dto";
import { ContentFilter } from "../entities/content-filter.entity";
import ApplyFilterOperation from "../operations/apply-filter.operation";
import ApplyFiltersOperation from "../operations/apply-filters.operation";
import { CreateContentFilterOperation } from "../operations/create-content-filter.operation";
import { ContentFilterRepository } from "../repositories/content-filter.repository";
import { IContentFilterRepository } from "../repositories/interfaces/content-filter.repository.interface";
import { IContentFilterService } from "./interfaces/content-filter.interface";

@Injectable()
export class ContentFiltersService extends CRUDService<ContentFilter, CreateContentFilterDto, UpdateContentFilterDto> implements IContentFilterService {
	private readonly applyFilterOperation: ApplyFilterOperation;
	private readonly applyFiltersOperation: ApplyFiltersOperation;
	constructor(
		@Inject(ContentFilterRepository)
		contentFilterRepository: IContentFilterRepository,
		@Inject(ArticlesRepository)
		articleRepository: IArticlesRepository,
		@Inject(RejectedContentRepository)
		rejectedContentRepository: IRejectedContentRepository
	) {
		super(contentFilterRepository, contentFilterJoiSchema);
		this.applyFilterOperation = new ApplyFilterOperation(articleRepository, contentFilterRepository, rejectedContentRepository, applyFilterJoiSchema);
		this.applyFiltersOperation = new ApplyFiltersOperation(articleRepository, contentFilterRepository, rejectedContentRepository);
		this.createOperation = new CreateContentFilterOperation(contentFilterRepository, contentFilterJoiSchema, articleRepository, rejectedContentRepository);
	}
	applyFilter(data: { ruleId: string; }): Promise<any> {
		return this.applyFilterOperation.execute(data);
	}
	applyFilters(): Promise<any> {
		return this.applyFiltersOperation.execute();
	}
}
