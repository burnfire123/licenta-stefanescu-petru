import { Model, Document } from "mongoose";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<TEntity extends Document> extends Operation<
  string,
  TEntity
> {
  protected findByIdOperation: FindByIdOperation<TEntity> =
    new FindByIdOperation<TEntity>(this.model);
  constructor(private model: Model<TEntity>) {
    super();
  }
  async execute(data: string): Promise<TEntity> {
    const results = await this.findByIdOperation.execute(data);
    return results.deleteOne();
  }
}
