import { InjectModel } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";
import { CreateTargetDto } from "../dto/create-target.dto";
import { UpdateTargetDto } from "../dto/update-target.dto";
import { Target, TargetDocument } from "../entities/target.entity";
import { ITargetRepository } from "./interfaces/target.repository.interface";
import { Model } from "mongoose";
import { MongoRepository } from "src/src/generics/repositories/mongorepository";

export class TargetRepository extends MongoRepository<Target, TargetDocument, CreateTargetDto, UpdateTargetDto> implements ITargetRepository {
	constructor(@InjectModel(Target.name) targetModel: Model<Target>) {
		super(targetModel);
	}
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
}