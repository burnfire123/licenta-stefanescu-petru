import { IPublicationRepository } from "../../publications/repositories/interfaces/publication.repository.interface";
import { Operation } from "../../generics/operations/operation";
import { SearchContentDto } from "../dto/search-content.dto";
import { Article } from "../entities/article.entity";
import { Injectable } from "@nestjs/common";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Publication, Target } from "@prisma/client";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import Joi from "joi";
import { ITargetRepository } from "../../targets/repositories/interfaces/target.repository.interface";
import { IArticlesRepository } from "../repositories/interfaces/article.repository.interface";

type TInput = SearchContentDto;
type TOutput = Article[];

@Injectable()
export class SearchContentOperation extends Operation<TInput, TOutput> {
	constructor(
		publicationRepository: IPublicationRepository,
		targetRepository: ITargetRepository,
		private readonly articleRepository: IArticlesRepository,
		searchContentSchema: Joi.Schema,
	) {
		super();
		this.validateInputOperation = new ValidateInputOperation(searchContentSchema);
		this.findPublicationByIdOperation = new FindByIdOperation(publicationRepository);
		this.findTargetByIdOperation = new FindByIdOperation(targetRepository);
	}
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	private readonly findPublicationByIdOperation: FindByIdOperation<Publication>;
	private readonly findTargetByIdOperation: FindByIdOperation<Target>;
	getFullSearchCriteria(data: SearchContentDto & { target?: Target }) {
		const elements: string[] = [];
		if (data.searchCriteria) {
			elements.push(...data.searchCriteria.split(" "));
		}
		if (data.targetId) {
			elements.push(data.target.name.toLowerCase(), ...data.target.aliases.map(alias => alias.toLowerCase()));
		}
		return elements;
	}
	async execute(data: SearchContentDto): Promise<TOutput> {
		await this.validateInputOperation.execute(data);
		let target: Target;
		if (data.publicationId) {
			await this.findPublicationByIdOperation.execute(data.publicationId);
		}
		if (data.targetId) {
			target = await this.findTargetByIdOperation.execute(data.targetId);
		}
		const fullSearchCriteria = this.getFullSearchCriteria({ ...data, target });
		const result = await this.articleRepository.getAllFiltered({
			where: {
				publicationId: data.publicationId || undefined,
			}
		});
		return result.filter(article => {
			if (data.minimumNumberOfTrainingData && article.trainingData.length < data.minimumNumberOfTrainingData) {
				return false;
			}
			if (fullSearchCriteria.length && !article.content.some(content => {
				if (target && content.includes(target.name)) {
					return true;
				}
				if (target?.aliases && target.aliases.some(alias => content.includes(alias))) {
					return true;
				}
				return content.split(/[\W]/).some(word => fullSearchCriteria.includes(word.toLowerCase()));
			})) {
				return false;
			}
			return true;
		});
	}
}