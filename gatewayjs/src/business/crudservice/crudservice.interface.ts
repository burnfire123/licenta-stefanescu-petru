import { Document } from "mongoose";

export interface ICreateService<TEntity extends Document, TEntityDTO> {
  create(data: TEntityDTO): Promise<TEntity>;
}

export interface IGetAllService<TEntity extends Document> {
  getAll(): Promise<TEntity[]>;
}

export interface IFindByIdService<TEntity extends Document> {
  findById(id: string): Promise<TEntity>;
}

export interface IDeleteService<TEntity extends Document> {
  delete(id: string): Promise<TEntity>;
}

export interface IUpdateService<TEntity extends Document, TEntityDTO> {
  update(id: string, data: TEntityDTO): Promise<TEntity>;
}
export interface ICRUDService<TEntity extends Document, TEntityDTO>
  extends ICreateService<TEntity, TEntityDTO>,
    IUpdateService<TEntity, TEntityDTO>,
    IGetAllService<TEntity>,
    IFindByIdService<TEntity>,
    IDeleteService<TEntity> {}
