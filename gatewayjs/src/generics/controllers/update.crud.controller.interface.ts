import { Entity } from "../domain/entity.interface";

export interface IUpdateCRUDController<TEntity extends Entity, TUpdateEntityDto> {
	update(id: string, data: TUpdateEntityDto): Promise<TEntity>;
}