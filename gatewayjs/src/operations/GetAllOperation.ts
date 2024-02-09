import * as mongoose from "mongoose";
import { Operation } from "./Operation";

export default class GetAllOperation<TEntity> extends Operation<
  void,
  mongoose.HydratedDocument<TEntity>[]
> {
  constructor(private model: mongoose.Model<TEntity>) {
    super();
  }
  async execute(): Promise<mongoose.HydratedDocument<TEntity>[]> {
    return this.model.find().exec();
  }
}
