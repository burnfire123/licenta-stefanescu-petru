import { Inject, Injectable } from "@nestjs/common";
import { Db } from "mongodb";
import { CRUDService } from "src/business/crudservice/crudservice";
import EmitEventServiceDecorator from "src/business/decorators/EmitEventServiceDecorator";
import { Learner } from "src/models/Learner";
import CreateOperation from "src/operations/CreateOperation";
import AuthorizeLearnerOperation, {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "src/operations/Learner/AuthorizeLearnerOperation";
import CreateLearnerOperation from "src/operations/Learner/CreateOperation";
import UpdateLearnerOperation from "src/operations/Learner/UpdateOperation";
import UpdateOperation from "src/operations/UpdateOperation";
import { EventEmitter } from "stream";
import { ILearnerService } from "./learner.interface";

@Injectable()
export class LearnerService
  extends CRUDService<Learner>
  implements ILearnerService
{
  constructor(@Inject("dbConnection") dbConnection: Db) {
    super(dbConnection, "learner", {
      userId: {
        presence: true,
      },
      active: {
        presence: true,
        type: "boolean",
      },
      configs: {
        presence: true,
        type: "array",
      },
    });
  }
  authorizeLearner(
    args: IAuthorizeLearnerInput,
  ): Promise<IAuthorizeLearnerOutput> {
    return this.authorizeLearnerOperation.execute(args);
  }
  protected createOperation: CreateOperation<Learner, Learner> =
    new CreateLearnerOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  protected updateOperation: UpdateOperation<Learner> =
    new UpdateLearnerOperation(
      this.dbConnection,
      this.entityName,
      this.constraints,
    );
  private authorizeLearnerOperation: AuthorizeLearnerOperation =
    new AuthorizeLearnerOperation(this.dbConnection, this.entityName);
}

@Injectable()
export class EventEmittingLearnerService
  extends EmitEventServiceDecorator<Learner>
  implements ILearnerService
{
  service: ILearnerService;
  constructor(
    @Inject(LearnerService) service: ILearnerService,
    @Inject("learnerEventEmitter") eventEmitter: EventEmitter,
  ) {
    super(service, eventEmitter);
  }
  authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
    return this.service.authorizeLearner(args);
  }
}
