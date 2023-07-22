import { EntityName } from "../../models/EntityName";
import ValidationError from "../../models/errors/ValidationError";
import IValidatorConstraints from "../../models/IValidatorConstraints";
import FindByIdOperation from "./FindByIdOperation";
import { Operation } from "./Operation";
import { Db, ObjectId } from "mongodb";

export default class UpdateOperation<Entity>
  extends Operation<Entity & { _id: ObjectId, currentUser?: any }, Entity> {
  private findByIdOperation: FindByIdOperation<Entity>;
  constructor(
    dbConnection: Db,
    entityName: EntityName,
    constraints: IValidatorConstraints,
  ) {
    super(dbConnection, entityName, constraints);
    this.findByIdOperation = new FindByIdOperation(
      dbConnection,
      entityName,
      constraints,
    );
  }
  async execute(data: Entity & { _id: ObjectId, currentUser?: any }): Promise<Entity> {
    const errors = this.validate(data);
    const { _id } = data;
    if (errors) {
      throw new ValidationError(this.entityName, "", errors);
    }
    const found = await this.findByIdOperation.execute(_id);
    delete data.currentUser;
    await this.dbConnection.collection(this.entityName).updateOne({
      _id,
    }, {
      $set: data
    });
    return found;
  }
}
