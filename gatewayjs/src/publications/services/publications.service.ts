import { Inject, Injectable } from "@nestjs/common";
import { CrawlerRepository } from "../../crawlers/repositories/crawler.repository";
import { ICrawlerRepository } from "../../crawlers/repositories/interfaces/crawler.repository.interface";
import CRUDService from "../../generics/services/crud.service";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { publicationJoiSchema } from "../schemas/joi/publication.joi.schema";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { CreatePublicationOperation } from "../operations/create-publication.operation";
import { UpdatePublicationOperation } from "../operations/update-publication.operation";
import { IPublicationRepository } from "../repositories/interfaces/publication.repository.interface";
import { PublicationRepository } from "../repositories/publication.repository";
import { IPublicationService } from "./publication.service.interface";

@Injectable()
export class PublicationService
	extends CRUDService<Publication, CreatePublicationDto, UpdatePublicationDto>
	implements IPublicationService {
	constructor(
		@Inject(PublicationRepository) publicationRepository: IPublicationRepository,
		@Inject(CrawlerRepository) crawlerRepository: ICrawlerRepository,
	) {
		super(publicationRepository, publicationJoiSchema);
		this.createOperation = new CreatePublicationOperation(publicationRepository, publicationJoiSchema, crawlerRepository);
		this.updateOperation = new UpdatePublicationOperation(publicationRepository, publicationJoiSchema, crawlerRepository);
	}
}
