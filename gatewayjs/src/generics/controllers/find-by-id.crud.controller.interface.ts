import { Entity } from "../domain/entity.interface";

export interface IFindByIdCRUDController<TEntity extends Entity> {
	findById(id: string): Promise<TEntity>;
}