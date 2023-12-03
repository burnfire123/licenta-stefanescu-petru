import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Target } from "../models/Target";
import FindTargetCyclicDependenciesOperation from "../operations/Target/FindTargetCyclicDependenciesOperation";
import { ITargetService } from "./target.interface";

@Injectable()
export class TargetService
  extends CRUDService<Target>
  implements ITargetService
{
  private findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation =
    new FindTargetCyclicDependenciesOperation(this.model);
  constructor(@InjectModel(Target.name) targetModel: Model<Target>) {
    super(targetModel);
  }

  async create(data: Target): Promise<Target> {
    const { relations } = data;
    if (relations && relations.length) {
      await Promise.all(relations.map((r) => this.findById(r.otherId)));
      const hasCycles =
        await this.findTargetCyclicDependenciesOperation.execute({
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
        await this.findTargetCyclicDependenciesOperation.execute({
          ...data,
          id,
        });
      if (hasCycles) {
        throw new ConflictException({
          error: "Updating this target would create a cyclic dependency.",
          targetId: data.id,
          relations,
        });
      }
    }
    return super.update(id, data);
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
