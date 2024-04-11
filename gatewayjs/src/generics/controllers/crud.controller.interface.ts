import { Entity } from "../domain/entity.interface";

export interface ICRUDController<
	TEntity extends Entity,
	TCreateEntityDto,
	TUpdateEntityDto
> {
	create(data: TCreateEntityDto): Promise<TEntity>;
	update(id: string, data: TUpdateEntityDto): Promise<TEntity>;
	delete(id: string): Promise<TEntity>;
	findById(id: string): Promise<TEntity>;
	getAll(): Promise<TEntity[]>;
}
