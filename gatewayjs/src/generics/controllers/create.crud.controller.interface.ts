import { Entity } from "../domain/entity.interface";

export interface ICreateCRUDController<TEntity extends Entity, TCreateEntityDto> {
	create(data: TCreateEntityDto): Promise<TEntity>;
}