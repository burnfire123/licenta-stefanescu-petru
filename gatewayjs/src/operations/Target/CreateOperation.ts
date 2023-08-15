import { WithId } from "mongodb";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";
import FindTargetCyclicDependenciesOperation from "./FindTargetCyclicDependenciesOperation";
import AddRelationsToRelatedTargetsOperation from "./AddRelationsToRelatedTargetsOperation";
import ConflictError from "src/models/errors/ConflictError";
import { Target } from "src/models/Target";

export default class CreateTargetOperation extends CreateOperation<Target> {
  private findTargetById: FindByIdOperation<Target> = new FindByIdOperation(
    this.dbConnection,
    this.entityName,
  );
  private findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation =
    new FindTargetCyclicDependenciesOperation(
      this.dbConnection,
      this.entityName,
    );
  private addRelationsToRelatedTargetsOperation: AddRelationsToRelatedTargetsOperation =
    new AddRelationsToRelatedTargetsOperation(
      this.dbConnection,
      this.entityName,
    );
  async execute(data: Partial<Target>): Promise<WithId<Target>> {
    const { relations } = data;
    if (relations && relations.length) {
      const foundTargets = await Promise.all(
        relations.map((r) => this.findTargetById.execute(r.otherId)),
      );
      const hasCycles =
        await this.findTargetCyclicDependenciesOperation.execute({
          _id: foundTargets[0]?._id,
          relations,
        });
      if (hasCycles) {
        throw new ConflictError(
          `Creating this target would create a cyclic dependency.`,
          {
            relations,
          },
        );
      }
    }
    const createResult = await super.execute(data);
    await this.addRelationsToRelatedTargetsOperation.execute(createResult);
    return createResult;
  }
}
