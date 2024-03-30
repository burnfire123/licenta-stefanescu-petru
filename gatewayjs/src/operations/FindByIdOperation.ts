import { Operation } from "./Operation";
import { IFindByIdRepository } from "../generics/repositories/interfaces/findbyidrepository.interface";

export default class FindByIdOperation<TEntity> extends Operation<string, TEntity> {
  constructor(private readonly repository: IFindByIdRepository<TEntity>) {
    super();
  }
  async execute(data: string): Promise<TEntity> {
    return this.repository.findById(data);
  }
}
