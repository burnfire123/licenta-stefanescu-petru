import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreatePublicationDto } from "../dto/create-publication.dto";
import { UpdatePublicationDto } from "../dto/update-publication.dto";
import { Publication } from "../entities/publication.entity";
import { IPublicationRepository } from "./interfaces/publication.repository.interface";

@Injectable()
export class PublicationRepository
	implements IPublicationRepository {
	constructor(
		@Inject(DatabaseService)
		private readonly databaseService: DatabaseService
	) {
	}
	countAll(): Promise<number> {
		return this.databaseService.publication.count();
	}
	create(data: CreatePublicationDto): Promise<Publication> {
		return this.databaseService.publication.create({
			data: {
				name: data.name,
				url: data.url,
				crawlerId: data.crawlerId,
				description: data.description,
				imageUrl: data.imageUrl,
			},
			include: {
				articles: true,
				Crawler: true,
			}
		});
	}
	update(id: string, data: UpdatePublicationDto): Promise<Publication> {
		return this.databaseService.publication.update({
			where: {
				id
			},
			data: {
				crawlerId: data.crawlerId,
				description: data.description,
				imageUrl: data.imageUrl,
				name: data.name,
				url: data.url,
			},
			include: {
				articles: true,
				Crawler: true,
			}
		});
	}
	findById(id: string): Promise<Publication> {
		return this.databaseService.publication.findFirst({
			where: {
				id
			},
			include: {
				articles: true,
				Crawler: true,
			}
		});
	}
	getAll(): Promise<Publication[]> {
		return this.databaseService.publication.findMany({
			include: {
				articles: true,
				Crawler: true,
			}
		});
	}
	delete(id: string): Promise<Publication> {
		return this.databaseService.publication.delete({
			where: {
				id
			},
			include: {
				articles: true,
				Crawler: true,
			}
		})
	}
}
