import { Operation } from "./Operation";
import { WithId } from "mongodb";

export default class GetAllOperation<Entity> extends Operation<
  void,
  WithId<Entity>[]
> {
  async execute(): Promise<WithId<Entity>[]> {
    return this.dbConnection
      .collection<Entity>(this.entityName)
      .find()
      .toArray();
  }
}
