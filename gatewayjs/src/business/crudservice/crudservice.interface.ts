import { Document } from "mongoose";

export interface ICreateService<TEntityDocument extends Document, TEntityDTO> {
  create(data: TEntityDTO): Promise<TEntityDocument>;
}

export interface IGetAllService<TEntity> {
  getAll(): Promise<TEntity[]>;
}

export interface IFindByIdService<TEntityDocument extends Document> {
  findById(id: string): Promise<TEntityDocument>;
}

export interface IDeleteService<TEntityDocument extends Document> {
  delete(id: string): Promise<TEntityDocument>;
}

export interface IUpdateService<TEntityDocument extends Document, TEntityDTO> {
  update(id: string, data: TEntityDTO): Promise<TEntityDocument>;
}
export interface ICRUDService<TEntity, TEntityDocument extends Document, TEntityDTO>
  extends ICreateService<TEntityDocument, TEntityDTO>,
    IUpdateService<TEntityDocument, TEntityDTO>,
    IGetAllService<TEntityDocument>,
    IFindByIdService<TEntityDocument>,
    IDeleteService<TEntityDocument> {}
