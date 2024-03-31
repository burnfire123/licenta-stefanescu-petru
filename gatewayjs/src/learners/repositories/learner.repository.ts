import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner, LearnerDocument } from "../entities/learner.entity";
import { ILearnerRepository } from "./interfaces/learner.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

export class LearnerRepository extends MongoRepository<Learner, LearnerDocument, CreateLearnerDto, UpdateLearnerDto> implements ILearnerRepository {
	constructor(@InjectModel(Learner.name) learnerModel: Model<Learner>) {
		super(learnerModel);
	}
	getEntityFromDocument(document: Document<unknown, {}, Learner> & Learner & { _id: Types.ObjectId; }): Learner {
		return {
			id: document.id,
			active: document.active,
			configs: document.configs,
			status: document.status,
			user: document.user,
		};
	}
	async create(data: CreateLearnerDto): Promise<Learner> {
		const result = await this.model.create({
			active: data.active,
			configs: data.configs,
			status: data.status,
			user: data.userId
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateLearnerDto): Promise<Learner> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				configs: data.configs,
				status: data.status,
				user: data.userId,
			}
		});
		return this.getEntityFromDocument(result);
	}
}