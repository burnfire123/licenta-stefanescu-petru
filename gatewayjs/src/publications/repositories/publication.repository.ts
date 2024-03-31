import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "./interfaces/publication.repository.interface";
import { Model } from "mongoose";

export class PublicationRepository implements IPublicationRepository {
	constructor(@InjectModel(Publication.name) private publicationModel: Model<Publication>) { }
	getEntityFromDocument(document: Document<unknown, {}, Publication> & Publication & { _id: Types.ObjectId; }): Publication {
		return {
			articles: document.articles,
			id: document.id,
			name: document.name,
			url: document.url,
			description: document.description,
		};
	}
	async create(data: CreatePublicationDto): Promise<Publication> {
		const result = await this.publicationModel.create({
			description: data.description,
			name: data.name,
			url: data.url,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdatePublicationDto): Promise<Publication> {
		const result = await this.publicationModel.findByIdAndUpdate(id, {
			$set: {
				description: data.description,
				name: data.name,
				url: data.url,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<Publication> {
		const result = await this.publicationModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<Publication[]> {
		const result = await this.publicationModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<Publication> {
		const result = await this.publicationModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}