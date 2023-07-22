import { Db } from "mongodb";
import { Learner } from "../models/Learner";
import { CRUDService, ICRUDService } from "./CRUDService";

export interface ILearnerService extends ICRUDService<Learner> {
}

export class LearnerService extends CRUDService<Learner>
  implements ILearnerService {
  constructor(dbConnection: Db) {
    super(dbConnection, "learner", {
      userId: {
        presence: true,
        type: "string",
      },
    });
  }
}
