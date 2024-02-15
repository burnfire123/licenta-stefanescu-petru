import { Controller, Inject } from "@nestjs/common";
import { Learner, LearnerDocument } from "../models/learner";
import { LearnerDTO } from "../models/learner/dto";
import { WithCurrentUser } from "../models/user/WithCurrentUser";
import { BaseController } from "../presentation/base/base.controller";
import { IBaseController } from "../presentation/base/base.controller.interface";
import { ILearnerService } from "./learner.interface";
import { EventEmittingLearnerService } from "./learner.service";

export interface ILearnerController extends IBaseController<
  Learner, LearnerDocument, WithCurrentUser<LearnerDTO>
> {

}

@Controller("learner")
export class LearnerController
  extends BaseController<Learner, LearnerDocument, WithCurrentUser<LearnerDTO>>
  implements ILearnerController
{
  constructor(@Inject(EventEmittingLearnerService) service: ILearnerService) {
    super(service);
  }
  service: ILearnerService;
}
