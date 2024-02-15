import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Learner, LearnerDocument } from "../models/learner";
import { LearnerDTO } from "../models/learner/dto";
import { WithCurrentUser } from "../models/user/WithCurrentUser";
import {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "../operations/Learner/AuthorizeLearnerOperation";

export interface ILearnerService extends ICRUDService<Learner, LearnerDocument, WithCurrentUser<LearnerDTO>> {
  authorizeLearner(
    args: IAuthorizeLearnerInput,
  ): Promise<IAuthorizeLearnerOutput>;
}
