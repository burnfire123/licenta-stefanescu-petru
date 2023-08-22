import { Db, ObjectId } from "mongodb";
import { EntityName } from "../models/EntityName";
import { WithId } from "../models/WithId";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<Entity> extends Operation<
  string,
  WithId<Entity>
> {
  protected findByIdOperation: FindByIdOperation<Entity>;
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
    this.findByIdOperation = new FindByIdOperation(dbConnection, entityName);
  }
  async execute(data: string): Promise<WithId<Entity>> {
    const _id = new ObjectId(data);
    const results = await this.findByIdOperation.execute(data);
    await this.dbConnection.collection(this.entityName).deleteOne({
      _id,
    });
    return results;
  }
}
