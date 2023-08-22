import { WithId } from "../models/WithId";
import { Operation } from "./Operation";

export default class GetAllOperation<Entity> extends Operation<
  void,
  WithId<Entity>[]
> {
  async execute(): Promise<WithId<Entity>[]> {
    const dbResult = await this.dbConnection
      .collection<Entity>(this.entityName)
      .find()
      .toArray();
    const result = [];
    for (const r of dbResult) {
      result.push({
        ...r,
        _id: r._id.toString(),
      });
    }
    return result;
  }
}
