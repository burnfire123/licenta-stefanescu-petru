import UpdateOperation from "../UpdateOperation";
import FindByIdOperation from "../FindByIdOperation";
import FindTargetCyclicDependenciesOperation from "./FindTargetCyclicDependenciesOperation";
import _ from "lodash";
import AddRelationsToRelatedTargetsOperation from "./AddRelationsToRelatedTargetsOperation";
import RemoveRelationsFromRelatedTargetsOperation from "./RemoveRelationsFromRelatedTargetsOperation";
import { ConflictException } from "@nestjs/common";
import { Target, TargetRelation } from "../../models/Target";
import { WithId } from "src/src/models/WithId";

export default class UpdateTargetOperation extends UpdateOperation<Target> {
  private findTargetById: FindByIdOperation<Target> = new FindByIdOperation(
    this.dbConnection,
    this.entityName,
  );
  private findCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation =
    new FindTargetCyclicDependenciesOperation(
      this.dbConnection,
      this.entityName,
    );
  private addRelationsToRelatedTargetsOperation: AddRelationsToRelatedTargetsOperation =
    new AddRelationsToRelatedTargetsOperation(
      this.dbConnection,
      this.entityName,
    );
  private removeRelationsFromRelatedTargetsOperation: RemoveRelationsFromRelatedTargetsOperation =
    new RemoveRelationsFromRelatedTargetsOperation(
      this.dbConnection,
      this.entityName,
    );
  async execute(data: WithId<Target>): Promise<WithId<Target>> {
    const { relations } = data;
    if (relations && relations.length) {
      await Promise.all(
        relations.map((r) => this.findTargetById.execute(r.otherId)),
      );
      if (relations.some((r) => r.otherId === data._id)) {
        throw new ConflictException({
          error: "Can't have a target relation with itself",
        });
      }
      const hasCycles = await this.findCyclicDependenciesOperation.execute(
        data,
      );
      if (hasCycles) {
        throw new ConflictException({
          error: "Updating this target would create a cyclic dependency.",
          targetId: data._id,
          relations,
        });
      }
      await this.updateRelationsFromRelatedTargets(data);
    }
    await super.execute(data);
    return this.findTargetById.execute(data._id);
  }
  private async updateRelationsFromRelatedTargets(
    data: WithId<Pick<Target, "relations">>,
  ) {
    const { relations: dbRelations } = await this.findTargetById.execute(
      data._id,
    );
    const { relations: providedRelations } = data;
    if (providedRelations && dbRelations) {
      const relationsEqualComparator = (
        a: WithId<TargetRelation>,
        b: WithId<TargetRelation>,
      ) => a.otherId === b._id;
      const toBeDeletedRelations = _.differenceWith(
        dbRelations,
        providedRelations,
        relationsEqualComparator,
      );
      const toBeAddedRelations = _.differenceWith(
        providedRelations,
        dbRelations,
        relationsEqualComparator,
      );
      // The order matters here
      await this.removeRelationsFromRelatedTargetsOperation.execute(
        toBeDeletedRelations,
      );
      await this.addRelationsToRelatedTargetsOperation.execute({
        _id: data._id,
        relations: toBeAddedRelations,
      });
    }
  }
}
