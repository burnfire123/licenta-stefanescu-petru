import { Inject, Injectable } from "@nestjs/common";
import { Article } from "../../articles/entities/article.entity";
import { ArticlesRepository } from "../../articles/repositories/article.repository";
import { IArticlesRepository } from "../../articles/repositories/interfaces/article.repository.interface";
import CRUDService from "../../generics/services/crud.service";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { trainDataJoiSchema } from "../dto/train-data.joischema";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData } from "../entities/train-data.entity";
import { CreateTrainDataOperation } from "../operations/create-train-data.operation";
import { UpdateTrainDataOperation } from "../operations/update-train-data.operation";
import { ITrainDataRepository } from "../repositories/interfaces/train-data.repository.interface";
import { TrainDataRepository } from "../repositories/train-data.repository";
import { ITrainDataService } from "./train-data.service.interface";

@Injectable()
export class TrainDataService
	extends CRUDService<TrainData, CreateTrainDataDto, UpdateTrainDataDto>
	implements ITrainDataService {
	constructor(
		@Inject(TrainDataRepository) trainDataRepository: ITrainDataRepository,
		@Inject(ArticlesRepository) private readonly articleRepository: IArticlesRepository,
	) {
		super(trainDataRepository, trainDataJoiSchema);
		this.createOperation = new CreateTrainDataOperation(trainDataRepository, trainDataJoiSchema, articleRepository);
		this.updateOperation = new UpdateTrainDataOperation(trainDataRepository, trainDataJoiSchema, articleRepository);
	}
}