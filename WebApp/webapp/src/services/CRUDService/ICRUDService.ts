import { WithId } from "../../models/WithId"

export interface ICRUDService<TEntity, TEntityDTO> {
	getAll(token: string): Promise<TEntity[]>
	findById(token: string, id: string): Promise<TEntity>
	delete(token: string, id: string): Promise<TEntity>
	update(token: string, updateData: WithId<TEntityDTO>): Promise<TEntity>
	create(token: string, createData: TEntityDTO): Promise<TEntity>
}
