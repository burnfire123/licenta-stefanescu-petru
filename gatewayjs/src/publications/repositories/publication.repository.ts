import { Inject } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "./interfaces/publication.repository.interface";

export class PublicationRepository
	implements IPublicationRepository {
	constructor(
		@Inject(DatabaseService)
		private readonly databaseService: DatabaseService
	) {
	}
	create(data: CreatePublicationDto): Promise<Publication> {
		return this.databaseService.publication.create({
			data
		});
	}
	update(id: string, data: UpdatePublicationDto): Promise<Publication> {
		return this.databaseService.publication.update({
			where: {
				id
			},
			data
		});
	}
	findById(id: string): Promise<Publication> {
		return this.databaseService.publication.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<Publication[]> {
		return this.databaseService.publication.findMany();
	}
	delete(id: string): Promise<Publication> {
		return this.databaseService.publication.delete({
			where: {
				id
			}
		})
	}
}
