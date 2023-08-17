import { Controller, Inject } from "@nestjs/common";
import { EntityName } from "../models/EntityName";
import { Learner } from "../models/Learner";
import { IAuthorizeLearnerInput } from "../operations/Learner/AuthorizeLearnerOperation";
import { BaseController } from "../presentation/base/base.controller";
import { ILearnerService } from "./learner.interface";
import { EventEmittingLearnerService } from "./learner.service";

@Controller("learner")
export class LearnerController
  extends BaseController<Learner>
  implements ILearnerService
{
  constructor(@Inject(EventEmittingLearnerService) service: ILearnerService) {
    super(service);
  }
  entityName: EntityName;
  service: ILearnerService;
  authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
    return this.service.authorizeLearner(args);
  }
}
