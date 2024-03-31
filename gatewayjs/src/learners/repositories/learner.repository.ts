import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "./interfaces/learner.repository.interface";
import { Model } from "mongoose";

export class LearnerRepository implements ILearnerRepository {
	constructor(@InjectModel(Learner.name) private learnerModel: Model<Learner>) { }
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
		const result = await this.learnerModel.create({
			active: data.active,
			configs: data.configs,
			status: data.status,
			user: data.userId
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateLearnerDto): Promise<Learner> {
		const result = await this.learnerModel.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				configs: data.configs,
				status: data.status,
				user: data.userId,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<Learner> {
		const result = await this.learnerModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<Learner[]> {
		const result = await this.learnerModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<Learner> {
		const result = await this.learnerModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}