import { Entity } from "../domain/entity.interface";
import { IMongoRepository } from "./interfaces/mongorepository.interface";
import { Model, HydratedDocument } from "mongoose";
import { NotFoundException } from "@nestjs/common";

export abstract class MongoRepository<TEntity extends Entity, TEntityDocument extends HydratedDocument<TEntity>, TEntityCreateDTO, TEntityUpdateDTO> implements IMongoRepository<TEntity, TEntityDocument, TEntityCreateDTO, TEntityUpdateDTO> {
	constructor(protected readonly model: Model<TEntity>) { }

	abstract getEntityFromDocument(document: HydratedDocument<TEntity>): TEntity;

	/**
	 * Precondition: data should only have correct fields
	 */
	async create(data: TEntityCreateDTO): Promise<TEntity> {
		const result = await this.model.create(data);
		return this.getEntityFromDocument(result);

	}
	/**
	 * Precondition: data should only have correct fields
	 */
	async update(id: string, data: TEntityUpdateDTO): Promise<TEntity> {
		const result = await this.model.findByIdAndUpdate(id, {
			$set: {
				...data,
			}
		});
		return this.getEntityFromDocument(result);
	}
	async findById(id: string): Promise<TEntity> {
		if (!id) {
			throw new NotFoundException({
				id,
			});
		}
		const result = await this.model.findById(id);
		if (!result) {
			throw new NotFoundException({
				id,
			});
		}
		return this.getEntityFromDocument(result);
	}
	async getAll(): Promise<TEntity[]> {
		const result = await this.model.find({});
		return result.map(this.getEntityFromDocument);
	}
	async delete(id: string): Promise<TEntity> {
		const result = await this.model.findByIdAndDelete(id);
		return this.getEntityFromDocument(result);
	}
}