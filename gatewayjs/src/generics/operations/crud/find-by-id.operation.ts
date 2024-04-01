import { IFindByIdRepository } from "../../repositories/interfaces/findbyidrepository.interface";
import { Operation } from "../operation";

export default class FindByIdOperation<TEntity> extends Operation<
  string,
  TEntity
> {
  constructor(private readonly repository: IFindByIdRepository<TEntity>) {
    super();
  }
  async execute(data: string): Promise<TEntity> {
    return this.repository.findById(data);
  }
}
