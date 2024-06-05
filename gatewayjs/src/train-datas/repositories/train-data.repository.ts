import { Inject, Injectable } from "@nestjs/common";
import { DatabaseService } from "../../database/database.service";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { ITrainDataRepository } from "./interfaces/train-data.repository.interface";

@Injectable()
export class TrainDataRepository
	implements ITrainDataRepository {
	constructor(@Inject(DatabaseService) private readonly databaseService: DatabaseService) {

	}
	countAll(): Promise<number> {
		return this.databaseService.trainData.count();
	}
	create(data: CreateTrainDataDto): Promise<TrainData> {
		return this.databaseService.trainData.create({
			data: {
				labels: data.labels,
				articleId: data.articleId,
				paragraph: data.paragraph,
			},
			include: {
				sourceArticle: true,
			}
		});
	}
	update(id: string, data: UpdateTrainDataDto): Promise<TrainData> {
		return this.databaseService.trainData.update({
			where: {
				id
			},
			data: {
				labels: data.labels,
				articleId: data.articleId,
				paragraph: data.paragraph,
			},
			include: {
				sourceArticle: true,
			}
		});
	}
	findById(id: string): Promise<TrainData> {
		return this.databaseService.trainData.findFirst({
			where: {
				id
			},
			include: {
				sourceArticle: true,
			}
		});
	}
	getAll(): Promise<TrainData[]> {
		return this.databaseService.trainData.findMany({
			include: {
				sourceArticle: true,
			}
		});
	}
	delete(id: string): Promise<TrainData> {
		return this.databaseService.trainData.delete(
			{
				where: {
					id
				},
				include: {
					sourceArticle: true,
				}
			}
		);
	}
}
