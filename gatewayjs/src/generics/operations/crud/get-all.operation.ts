import { IGetAllRepository } from "../../repositories/interfaces/getallrepository.interface";
import { Operation } from "../operation";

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
