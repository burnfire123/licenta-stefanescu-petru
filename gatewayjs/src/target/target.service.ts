import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import EmitEventServiceDecorator from "src/business/decorators/EmitEventServiceDecorator";
import { Target } from "src/models/Target";
import CreateOperation from "src/operations/CreateOperation";
import DeleteOperation from "src/operations/DeleteOperation";
import CreateTargetOperation from "src/operations/Target/CreateOperation";
import DeleteTargetOperation from "src/operations/Target/DeleteOperation";
import UpdateTargetOperation from "src/operations/Target/UpdateOperation";
import UpdateOperation from "src/operations/UpdateOperation";
import { EventEmitter } from "stream";
import { ITargetService } from "./target.interface";

@Injectable()
export class TargetService
  extends CRUDService<Target>
  implements ITargetService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "target", {
      name: {
        presence: true,
        type: "string",
      },
      type: {
        presence: true,
        type: "string",
        inclusion: ["party", "politician"],
      },
      data: {
        presence: true,
      },
      aliases: {
        type: "array",
      },
      occurences: {
        type: "array",
      },
      relations: {
        type: "array",
        presence: true,
      },
    });
  }
  protected createOperation: CreateOperation<Target, Target> =
    new CreateTargetOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected updateOperation: UpdateOperation<Target> =
    new UpdateTargetOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected deleteOperation: DeleteOperation<Target> =
    new DeleteTargetOperation(this.dbConnection, this.entityName);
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
    super(service, eventEmitter);
  }
}
