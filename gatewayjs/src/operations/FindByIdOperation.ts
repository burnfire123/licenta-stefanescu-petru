import { Operation } from "./Operation";
import { ObjectId, WithId } from "mongodb";
import NotFoundError from "src/models/errors/NotFoundError";

export default class FindByIdOperation<Entity> extends Operation<
  ObjectId,
  WithId<Entity>
> {
  async execute(data: ObjectId): Promise<WithId<Entity>> {
    if (typeof data === "string") {
      data = new ObjectId(data);
    }
    const results = await this.dbConnection
      .collection(this.entityName)
      .findOne<WithId<Entity>>({
        _id: data,
      });
    if (!results) {
      throw new NotFoundError(this.entityName, { id: data });
    }
    return results;
  }
}
