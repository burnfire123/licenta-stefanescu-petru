import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { ValidateIdOperation } from "../../generics/operations/validation/validate-id.operation";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { WithId } from "../../generics/types/with-id.type";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "../repositories/interfaces/publication.repository.interface";

type TInput = WithId<UpdatePublicationDto>;
type TOutput = Publication;

export class UpdatePublicationOperation extends Operation<TInput, TOutput> {
	constructor(
		private publicationRepository: IPublicationRepository,
		publicationJoiSchema: Joi.ObjectSchema,
		crawlerRepository: ICrawlerRepository,
	) {
		super();
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
		this.validateIdOperation = new ValidateIdOperation();
		this.validateInputOperation = new ValidateInputOperation(publicationJoiSchema);
		this.findByIdOperation = new FindByIdOperation(publicationRepository);
	}
	private readonly findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	private readonly findByIdOperation: FindByIdOperation<Publication>;
	private readonly validateIdOperation: ValidateIdOperation;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: TInput): Promise<Publication> {
		await Promise.all([
			this.validateIdOperation.execute(data.id),
			this.validateInputOperation.execute(data),
		]);
		await this.findByIdOperation.execute(data.id);
		const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
		if (!crawler.active) {
			throw new ConflictException({
				error: "Crawler is disabled.",
				id: crawler.id,
			});
		}
		return this.publicationRepository.update(data.id, data);
	}

}