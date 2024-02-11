import { Document } from "mongoose";

export interface IBaseController<TEntity extends Document, TEntityDTO> {
	create(data: TEntityDTO): Promise<TEntity>;
	update(id: string, data: TEntityDTO): Promise<TEntity>;
	delete(id: string): Promise<TEntity>;
	findById(id: string): Promise<TEntity>;
	getAll(): Promise<TEntity[]>;
}