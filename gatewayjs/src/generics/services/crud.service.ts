import FindByIdOperation from "../operations/crud/find-by-id.operation";
import GetAllOperation from "../operations/crud/get-all.operation";
import { ICRUDService } from "./interfaces/crudservice.interface";
import Joi from "joi";
import { ICRUDRepository } from "../repositories/interfaces/crudrepository.interface";
import { Entity } from "../domain/entity.interface";
import { CreateOperation } from "../operations/crud/create.operation";
import { UpdateOperation } from "../operations/crud/update.operation";
import { Operation } from "../operations/operation";
import DeleteOperation from "../operations/crud/delete.operation";

export default abstract class CRUDService<
	TEntity extends Entity,
	TEntityCreateDTO,
	TEntityUpdateDTO,
> implements ICRUDService<TEntity, TEntityCreateDTO, TEntityUpdateDTO>
{
	protected getAllOperation: GetAllOperation<TEntity> = new GetAllOperation(
		this.repository,
	);
	protected findByIdOperation: FindByIdOperation<TEntity> =
		new FindByIdOperation(this.repository);
	protected createOperation: Operation<TEntityCreateDTO, TEntity> =
		new CreateOperation(this.repository, this.joiSchema);
	protected updateOperation: Operation<TEntityUpdateDTO, TEntity> =
		new UpdateOperation(this.repository, this.joiSchema);
	protected deleteOperation: DeleteOperation<TEntity> = new DeleteOperation(this.repository);
	constructor(
		protected readonly repository: ICRUDRepository<
			TEntity,
			TEntityCreateDTO,
			TEntityUpdateDTO
		>,
		protected readonly joiSchema: Joi.Schema,
	) { }

	async create(data: TEntityCreateDTO): Promise<TEntity> {
		return this.createOperation.execute(data);
	}
	async update(id: string, data: TEntityUpdateDTO): Promise<TEntity> {
		return this.updateOperation.execute({ ...data, id });
	}
	async getAll(): Promise<TEntity[]> {
		return this.getAllOperation.execute();
	}
	async findById(id: string): Promise<TEntity> {
		return this.findByIdOperation.execute(id);
	}
	async delete(id: string): Promise<TEntity> {
		return this.deleteOperation.execute(id);
	}
}
