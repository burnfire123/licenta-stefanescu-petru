import { CRUDService, ICRUDService } from "./CRUDService";
import { Learner, PrismaClient } from "@prisma/client";

export interface ILearnerService extends ICRUDService<Learner> {
}

export class LearnerService extends CRUDService<Learner>
  implements ILearnerService {
  constructor(dbConnection: PrismaClient) {
    super(dbConnection, "learner", {
      userId: {
        presence: true,
        type: "string",
      },
    });
  }
}
