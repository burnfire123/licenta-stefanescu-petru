import { Db, ObjectId } from "mongodb";
import { EntityName } from "../../models/EntityName";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";

export default class DeleteOperation<Entity> extends Operation<ObjectId, Entity> {
  private findByIdOperation: FindByIdOperation<Entity>;
  constructor(dbConnection: Db, entityName: EntityName) {
    super(dbConnection, entityName);
    this.findByIdOperation = new FindByIdOperation(dbConnection, entityName);
  }
  async execute(data: ObjectId): Promise<Entity> {
    const results = await this.findByIdOperation.execute(data);
    await this.dbConnection.collection(this.entityName).deleteOne({
      _id: data
    });
    return results;
  }
}
