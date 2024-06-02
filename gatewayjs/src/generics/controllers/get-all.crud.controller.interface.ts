import { Entity } from "../domain/entity.interface";

export interface IGetAllCRUDController<TEntity extends Entity> {
	getAll(): Promise<TEntity[]>;

}