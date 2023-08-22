import { WithId } from "src/src/models/WithId";
import { Target } from "../../models/Target";
import DeleteOperation from "../DeleteOperation";
import RemoveRelationsFromRelatedTargetsOperation from "./RemoveRelationsFromRelatedTargetsOperation";

export default class DeleteTargetOperation extends DeleteOperation<Target> {
  private removeRelationsFromRelatedTargetsOperation: RemoveRelationsFromRelatedTargetsOperation =
    new RemoveRelationsFromRelatedTargetsOperation(
      this.dbConnection,
      this.entityName,
    );
  async execute(data: string): Promise<WithId<Target>> {
    const result = await super.execute(data);
    await this.removeRelationsFromRelatedTargetsOperation.execute(data);
    return result;
  }
}
