import { Model, Document } from "mongoose";
import { Operation } from "./Operation";

export default class GetAllOperation<TEntity extends Document> extends Operation<
  void,
  TEntity[]
> {
  constructor(private model: Model<TEntity>) {
    super();
  }
  async execute(): Promise<TEntity[]> {
    return this.model.find().exec();
  }
}
