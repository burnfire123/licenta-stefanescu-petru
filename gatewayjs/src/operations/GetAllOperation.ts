import { Model, Document } from "mongoose";
import { Operation } from "./Operation";

export default class GetAllOperation<Entity extends Document> extends Operation<
  void,
  Entity[]
> {
  constructor(private model: Model<Entity>) {
    super();
  }
  async execute(): Promise<Entity[]> {
    return this.model.find().exec();
  }
}
