import { Controller, Inject } from "@nestjs/common";
import { Learner } from "src/models/Learner";
import { IAuthorizeLearnerInput } from "src/operations/Learner/AuthorizeLearnerOperation";
import { BaseController } from "src/presentation/base/base.controller";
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
  service: ILearnerService;
  authorizeLearner(args: IAuthorizeLearnerInput): Promise<void> {
    return this.service.authorizeLearner(args);
  }
}
