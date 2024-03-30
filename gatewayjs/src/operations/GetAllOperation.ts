import { IGetAllRepository } from "../generics/repositories/interfaces/getallrepository.interface";
import { Operation } from "./Operation";

export default class GetAllOperation<TEntity> extends Operation<
  void,
  TEntity[]
> {
  constructor(private repository: IGetAllRepository<TEntity>) {
    super();
  }
  async execute(): Promise<TEntity[]> {
    return this.repository.getAll();
  }
}
