import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { ValidateInputOperation } from "../../generics/operations/validation/validate-input.operation";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import FindByIdOperation from "../../generics/operations/crud/find-by-id.operation";
import { Operation } from "../../generics/operations/operation";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "../repositories/interfaces/publication.repository.interface";

type TInput = CreatePublicationDto;
type TOutput = Publication;

export class CreatePublicationOperation extends Operation<TInput, TOutput> {
	constructor(
		private publicationRepository: IPublicationRepository,
		publicationJoiSchema: Joi.ObjectSchema,
		crawlerRepository: ICrawlerRepository,
	) {
		super();
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
		this.validateInputOperation = new ValidateInputOperation(publicationJoiSchema);
	}
	private readonly findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	private readonly validateInputOperation: ValidateInputOperation<TInput>;
	async execute(data: CreatePublicationDto): Promise<Publication> {
		await this.validateInputOperation.execute(data);
		const crawler = await this.findCrawlerByIdOperation.execute(data.crawlerId);
		if (!crawler.active) {
			throw new ConflictException({
				error: "Crawler is disabled.",
				id: crawler.id,
			});
		}
		return this.publicationRepository.create(data);
	}

}