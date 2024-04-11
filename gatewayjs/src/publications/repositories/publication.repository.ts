import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "./interfaces/publication.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongo.repository";

export class PublicationRepository
	extends MongoRepository<
		Publication,
		CreatePublicationDto,
		UpdatePublicationDto
	>
	implements IPublicationRepository {
	constructor(
		@InjectModel(Publication.name) publicationModel: Model<Publication>,
	) {
		super(publicationModel);
	}
	getEntityFromDocument(
		document: Document<unknown, {}, Publication> &
			Publication & { _id: Types.ObjectId },
	): Publication {
		return {
			articles: document.articles,
			id: document.id,
			name: document.name,
			url: document.url,
			description: document.description,
			crawler: document.crawler,
		};
	}
}
