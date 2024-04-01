import { Document } from "mongoose";

export interface IBaseController<
  TEntity,
  TEntityDocument extends Document,
  TEntityDTO,
> {
  create(data: TEntityDTO): Promise<TEntityDocument>;
  update(id: string, data: TEntityDTO): Promise<TEntityDocument>;
  delete(id: string): Promise<TEntityDocument>;
  findById(id: string): Promise<TEntityDocument>;
  getAll(): Promise<TEntityDocument[]>;
}
