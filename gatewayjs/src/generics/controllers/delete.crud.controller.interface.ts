import { Entity } from "../domain/entity.interface";

export interface IDeleteCRUDController<TEntity extends Entity> {
	delete(id: string): Promise<TEntity>;
}