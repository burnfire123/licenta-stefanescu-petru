import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { EventEmitter } from "stream";
import CRUDService from "../business/crudservice/crudservice.service";
import EmitEventServiceDecorator from "../business/decorators/EmitEventServiceDecorator";
import { Target, TargetDocument } from "../models/target";
import { TargetDTO, targetJoiSchema } from "../models/target/dto";
import FindTargetCyclicDependenciesOperation from "../operations/Target/FindTargetCyclicDependenciesOperation";
import { ITargetService } from "./target.interface";

@Injectable()
export class TargetService
  extends CRUDService<Target, TargetDocument, TargetDTO>
  implements ITargetService
{
  private findTargetCyclicDependenciesOperation: FindTargetCyclicDependenciesOperation =
    new FindTargetCyclicDependenciesOperation(this.model);
  constructor(@InjectModel(Target.name) targetModel: Model<TargetDocument>) {
    super(targetModel, targetJoiSchema);
  }

  async create(data: TargetDTO): Promise<TargetDocument> {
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

  async update(id: string, data: TargetDTO): Promise<TargetDocument> {
    const { relations } = data;
    if (relations && relations.length) {
      await Promise.all(relations.map((r) => this.findById(r.otherId)));
      if (relations.some((r) => r.otherId === id)) {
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
          targetId: id,
          relations,
        });
      }
    }
    return super.update(id, data);
  }
}

@Injectable()
export class EventEmittingTargetService
  extends EmitEventServiceDecorator<Target, TargetDocument, TargetDTO>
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
