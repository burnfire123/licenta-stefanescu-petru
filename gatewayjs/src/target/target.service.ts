import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import _ from "lodash";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Target, TargetRelation } from "../models/Target";
import AddRelationsToRelatedTargetsOperation from "../operations/Target/AddRelationsToRelatedTargetsOperation";
import FindTargetCyclicDependenciesOperation from "../operations/Target/FindTargetCyclicDependenciesOperation";
import RemoveRelationsFromRelatedTargetsOperation from "../operations/Target/RemoveRelationsFromRelatedTargetsOperation";
import { ITargetService } from "./target.interface";

@Injectable()
export class TargetService
  extends CRUDService<Target>
  implements ITargetService
{
  private findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation =
    new FindTargetCyclicDependenciesOperation(this.model);
  // TODO: move this logic to MongoDB
  private addRelationsToRelatedTargetsOperation: AddRelationsToRelatedTargetsOperation =
    new AddRelationsToRelatedTargetsOperation(this.model);
  private removeRelationsFromRelatedTargetsOperation: RemoveRelationsFromRelatedTargetsOperation =
    new RemoveRelationsFromRelatedTargetsOperation(this.model);
  constructor(@InjectModel(Target.name) targetModel: Model<Target>) {
    super(targetModel);
  }

  async create(data: Target): Promise<Target> {
    const { relations } = data;
    if (relations && relations.length) {
      const foundTargets = await Promise.all(
        relations.map((r) => this.findById(r.otherId)),
      );
      const hasCycles =
        await this.findTargetCyclicDependenciesOperation.execute({
          id: foundTargets[0]?.id,
          relations,
        });
      if (hasCycles) {
        throw new ConflictException({
          error: `Creating this target would create a cyclic dependency.`,
          relations,
        });
      }
    }
    const createResult = await super.create(data);
    await this.addRelationsToRelatedTargetsOperation.execute(createResult);
    return createResult;
  }

  async update(id: string, data: Target): Promise<Target> {
    const { relations } = data;
    if (relations && relations.length) {
      await Promise.all(relations.map((r) => this.findById(r.otherId)));
      if (relations.some((r) => r.otherId === data.id)) {
        throw new ConflictException({
          error: "Can't have a target relation with itself",
        });
      }
      const hasCycles =
        await this.findTargetCyclicDependenciesOperation.execute(data);
      if (hasCycles) {
        throw new ConflictException({
          error: "Updating this target would create a cyclic dependency.",
          targetId: data._id,
          relations,
        });
      }
      await this.updateRelationsFromRelatedTargets(data);
    }
    await super.update(id, data);
    return this.findById(data.id);
  }
  private async updateRelationsFromRelatedTargets(
    data: Pick<Target, "relations" | "id">,
  ) {
    const { relations: dbRelations } = await this.findById(data.id);
    const { relations: providedRelations } = data;
    if (providedRelations && dbRelations) {
      const relationsEqualComparator = (a: TargetRelation, b: TargetRelation) =>
        a.otherId === b._id;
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
        id: data.id,
        relations: toBeAddedRelations,
      });
    }
  }

  async delete(id: string): Promise<Target> {
    const result = await super.delete(id);
    await this.removeRelationsFromRelatedTargetsOperation.execute(id);
    return result;
  }
}

@Injectable()
export class EventEmittingTargetService
  extends EmitEventServiceDecorator<Target>
  implements ITargetService
{
  service: ITargetService;
  constructor(
    @Inject(TargetService) service: ITargetService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter, Target.name);
  }
}
