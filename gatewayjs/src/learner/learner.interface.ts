import { ICRUDService } from "../business/crudservice/crudservice.interface";
import { Learner } from "../models/Learner";
import {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "../operations/Learner/AuthorizeLearnerOperation";

export interface ILearnerService extends ICRUDService<Learner> {
  authorizeLearner(
    args: IAuthorizeLearnerInput,
  ): Promise<IAuthorizeLearnerOutput>;
}
