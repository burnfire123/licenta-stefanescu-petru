import { IDeleteRepository } from "../generics/repositories/interfaces/deleterepository.interface";
import { Operation } from "./Operation";

export default class DeleteOperation<TEntity> extends Operation<
  string,
  TEntity
> {
  constructor(private repository: IDeleteRepository<TEntity>) {
    super();
  }
  async execute(data: string): Promise<TEntity> {
    return this.repository.delete(data);
  }
}
