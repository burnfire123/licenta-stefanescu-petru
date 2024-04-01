import FindByIdOperation from "../operations/crud/find-by-id.operation";
import GetAllOperation from "../operations/crud/get-all.operation";
import { ICRUDService } from "./interfaces/crudservice.interface";
import { Model } from "mongoose";
import Joi from "joi";
import { idJoiSchema } from "../joischemas/id.joischema";
import { ICRUDRepository } from "../repositories/interfaces/crudrepository.interface";
import { Entity } from "../domain/entity.interface";
import { CreateOperation } from "../operations/crud/create.operation";
import { UpdateOperation } from "../operations/crud/update.operation";

export default abstract class CRUDService<
  TEntity extends Entity,
  TEntityCreateDTO,
  TEntityUpdateDTO,
> implements ICRUDService<TEntity, TEntityCreateDTO, TEntityUpdateDTO>
{
  private getAllOperation: GetAllOperation<TEntity> = new GetAllOperation(
    this.repository,
  );
  private findByIdOperation: FindByIdOperation<TEntity> = new FindByIdOperation(
    this.repository,
  );
  private createOperation: CreateOperation<TEntityCreateDTO, TEntity> = new CreateOperation(this.repository, this.joiSchema);
  private updateOperation: UpdateOperation<TEntityUpdateDTO, TEntity> = new UpdateOperation(this.repository, this.joiSchema);
  constructor(
    protected readonly repository: ICRUDRepository<TEntity, TEntityCreateDTO, TEntityUpdateDTO>,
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
    return this.repository.delete(id);
  }
}
