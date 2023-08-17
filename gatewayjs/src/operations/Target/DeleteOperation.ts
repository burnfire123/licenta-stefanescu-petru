import { ObjectId, WithId } from "mongodb";
import { Target } from "../../models/Target";
import DeleteOperation from "../DeleteOperation";
import RemoveRelationsFromRelatedTargetsOperation from "./RemoveRelationsFromRelatedTargetsOperation";

export default class DeleteTargetOperation extends DeleteOperation<Target> {
  private removeRelationsFromRelatedTargetsOperation: RemoveRelationsFromRelatedTargetsOperation =
    new RemoveRelationsFromRelatedTargetsOperation(
      this.dbConnection,
      this.entityName,
    );
  async execute(data: ObjectId): Promise<WithId<Target>> {
    const result = await super.execute(data);
    await this.removeRelationsFromRelatedTargetsOperation.execute(data);
    return result;
  }
}
