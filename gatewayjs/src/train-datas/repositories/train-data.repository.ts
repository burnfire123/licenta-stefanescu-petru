import { Document, Types } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongorepository";
import { CreateTrainDataDto } from "../dto/create-train-data.dto";
import { UpdateTrainDataDto } from "../dto/update-train-data.dto";
import { TrainData, TrainDataDocument } from "../entities/train-data.entity";
import { ITrainDataRepository } from "./interfaces/train-data.repository.interface";

export class TrainDataRepository extends MongoRepository<TrainData, TrainDataDocument, CreateTrainDataDto, UpdateTrainDataDto> implements ITrainDataRepository {
	getEntityFromDocument(document: Document<unknown, {}, TrainData> & TrainData & { _id: Types.ObjectId; }): TrainData {
		return {
			id: document.id,
			labels: document.labels,
			paragraph: document.paragraph,
			sourceArticle: document.sourceArticle,
		};
	}

}