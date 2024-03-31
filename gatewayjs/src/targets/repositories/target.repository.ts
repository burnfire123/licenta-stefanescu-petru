import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target } from "../entities/target.entity";
import { ITargetRepository } from "./interfaces/target.repository.interface";
import { Model } from "mongoose";

export class TargetRepository implements ITargetRepository {
	constructor(@InjectModel(Target.name) private targetModel: Model<Target>) { }
	getEntityFromDocument(document: Document<unknown, {}, Target> & Target & { _id: Types.ObjectId; }): Target {
		return {
			id: document.id,
			aliases: document.aliases,
			data: document.data,
			name: document.name,
			occurrences: document.occurrences,
			relations: document.relations,
			type: document.type,
		};
	}
	async create(data: CreateTargetDto): Promise<Target> {
		const result = await this.targetModel.create({
			aliases: data.aliases,
			data: data.data,
			name: data.name,
			relations: data.relations,
			type: data.type,
		});
		return this.getEntityFromDocument(result);
	}
	async update(id: string, data: UpdateTargetDto): Promise<Target> {
		const result = await this.targetModel.findByIdAndUpdate(id, {
			$set: {
				aliases: data.aliases,
				name: data.name,
				relations: data.relations,
				type: data.type,
				data: data.data,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<Target> {
		const result = await this.targetModel.findById(id);
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<Target[]> {
		const result = await this.targetModel.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<Target> {
		const result = await this.targetModel.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}

}