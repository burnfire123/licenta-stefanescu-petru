import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateLearnerDto } from "../dto/create-learner.dto";
import { UpdateLearnerDto } from "../dto/update-learner.dto";
import { Learner } from "../entities/learner.entity";
import { ILearnerRepository } from "./interfaces/learner.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "../../generics/repositories/mongo.repository";
import { WithCurrentUser } from "../../users/entities/with-current-user.entity";

export class LearnerRepository
	extends MongoRepository<Learner, WithCurrentUser<CreateLearnerDto>, WithCurrentUser<UpdateLearnerDto>>
	implements ILearnerRepository {
	constructor(@InjectModel(Learner.name) learnerModel: Model<Learner>) {
		super(learnerModel);
	}
	getEntityFromDocument(
		document: Document<unknown, {}, Learner> &
			Learner & { _id: Types.ObjectId },
	): Learner {
		return {
			id: document.id,
			active: document.active,
			configs: document.configs,
			status: document.status,
			user: document.user,
		};
	}
	async create(data: WithCurrentUser<CreateLearnerDto>): Promise<Learner> {
		const result = await this.model.create({
			active: data.active,
			configs: data.configs,
			status: data.status,
			user: data.currentUser.id,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: WithCurrentUser<UpdateLearnerDto>): Promise<Learner> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				active: data.active,
				configs: data.configs,
				status: data.status,
				user: data.currentUser.id,
			},
		});
		return this.getEntityFromDocument(result);
	}
}
