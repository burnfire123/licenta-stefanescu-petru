import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication, PublicationDocument } from "../entities/publication.entity";
import { IPublicationRepository } from "./interfaces/publication.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongorepository";

export class PublicationRepository extends MongoRepository<Publication, PublicationDocument, CreatePublicationDto, UpdatePublicationDto> implements IPublicationRepository {
	constructor(@InjectModel(Publication.name) publicationModel: Model<Publication>) {
		super(publicationModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, Publication> & Publication & { _id: Types.ObjectId; }): Publication {
		return {
			articles: document.articles,
			id: document.id,
			name: document.name,
			url: document.url,
			description: document.description,
		};
	}
}