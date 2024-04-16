import { Inject, Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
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
	create(data: CreateTrainDataDto): Promise<TrainData> {
		return this.databaseService.trainData.create({
			data
		});
	}
	update(id: string, data: UpdateTrainDataDto): Promise<TrainData> {
		return this.databaseService.trainData.update({
			where: {
				id
			},
			data
		});
	}
	findById(id: string): Promise<TrainData> {
		return this.databaseService.trainData.findFirst({
			where: {
				id
			}
		});
	}
	getAll(): Promise<TrainData[]> {
		return this.databaseService.trainData.findMany();
	}
	delete(id: string): Promise<TrainData> {
		return this.databaseService.trainData.delete(
			{
				where: {
					id
				}
			}
		);
	}
}
