import { Db, ObjectId, WithId } from "mongodb";
import { EntityName } from "src/models/EntityName";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<Entity> extends Operation<
  ObjectId,
  WithId<Entity>
> {
  protected findByIdOperation: FindByIdOperation<Entity>;
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
    this.findByIdOperation = new FindByIdOperation(dbConnection, entityName);
  }
  async execute(data: ObjectId): Promise<WithId<Entity>> {
    const results = await this.findByIdOperation.execute(data);
    await this.dbConnection.collection(this.entityName).deleteOne({
      _id: data,
    });
    return results;
  }
}
