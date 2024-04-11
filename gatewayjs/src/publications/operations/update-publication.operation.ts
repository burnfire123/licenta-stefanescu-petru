import { ConflictException } from "@nestjs/common";
import Joi from "joi";
import { Crawler } from "../../crawlers/entities/crawler.entity";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import { idJoiSchema } from "../../generics/joischemas/id.joischema";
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
		private publicationJoiSchema: Joi.ObjectSchema,
		crawlerRepository: ICrawlerRepository,
	) {
		super();
		this.findCrawlerByIdOperation = new FindByIdOperation(crawlerRepository);
	}
	private readonly findCrawlerByIdOperation: FindByIdOperation<Crawler>;
	async execute(data: TInput): Promise<Publication> {
		await Promise.all([
			idJoiSchema.validateAsync(data.id, { abortEarly: false }),
			this.publicationJoiSchema.validateAsync(data, { abortEarly: false })
		]);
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