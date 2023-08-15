import { ICRUDService } from "src/business/crudservice/crudservice.interface";
import { Learner } from "src/models/Learner";
import {
  IAuthorizeLearnerInput,
  IAuthorizeLearnerOutput,
} from "src/operations/Learner/AuthorizeLearnerOperation";

export interface ILearnerService extends ICRUDService<Learner> {
  authorizeLearner(
    args: IAuthorizeLearnerInput,
  ): Promise<IAuthorizeLearnerOutput>;
}
