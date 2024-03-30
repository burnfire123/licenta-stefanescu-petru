import { Entity } from "../../domain/entity.interface";
import { ICRUDRepository } from "./crudrepository.interface";
import { HydratedDocument } from "mongoose";

export interface IMongoRepository<TEntity extends Entity, TEntityDocument extends HydratedDocument<TEntity>, TEntityCreateDTO, TEntityUpdateDTO> extends ICRUDRepository<TEntity, TEntityCreateDTO, TEntityUpdateDTO> {
	getEntityFromDocument(document: TEntityDocument): TEntity;
}