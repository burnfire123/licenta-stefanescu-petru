import * as mongoose from "mongoose";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<TEntity> extends Operation<
  string,
  mongoose.HydratedDocument<TEntity>
> {
  protected findByIdOperation: FindByIdOperation<TEntity> =
    new FindByIdOperation<TEntity>(this.model);
  constructor(private model: mongoose.Model<TEntity>) {
    super();
  }
  async execute(data: string): Promise<mongoose.HydratedDocument<TEntity>> {
    const results = await this.findByIdOperation.execute(data);
    await results.deleteOne();
    return results;
  }
}
