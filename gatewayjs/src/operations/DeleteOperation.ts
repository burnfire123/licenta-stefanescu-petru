import { Model, Document } from "mongoose";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<Entity extends Document> extends Operation<
  string,
  Entity
> {
  protected findByIdOperation: FindByIdOperation<Entity> =
    new FindByIdOperation<Entity>(this.model);
  constructor(private model: Model<Entity>) {
    super();
  }
  async execute(data: string): Promise<Entity> {
    const results = await this.findByIdOperation.execute(data);
    await this.model.findByIdAndDelete(data);
    return results;
  }
}
