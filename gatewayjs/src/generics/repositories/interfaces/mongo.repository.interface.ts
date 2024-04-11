import { Entity } from "../../domain/entity.interface";
import { HydratedDocument } from "mongoose";

export interface IMongoRepository<TEntity extends Entity> {
	getEntityFromDocument(document: HydratedDocument<TEntity>): TEntity;
}