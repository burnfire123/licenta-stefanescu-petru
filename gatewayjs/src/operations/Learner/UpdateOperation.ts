import { ObjectId, WithId } from "mongodb";
import UpdateOperation from "../UpdateOperation";
import FindByIdOperation from "../FindByIdOperation";
import { WithCurrentUser } from "src/models/BasicEntity";
import { Learner } from "src/models/Learner";
import { User } from "src/models/User";

export default class UpdateLearnerOperation extends UpdateOperation<Learner> {
  private findUserById: FindByIdOperation<User> = new FindByIdOperation<User>(
    this.dbConnection,
    "user",
  );
  async execute(
    data: Partial<WithCurrentUser<Learner>> & { _id: ObjectId },
  ): Promise<WithId<Learner>> {
    if (data?.currentUser) {
      data.userId = data.currentUser._id;
    }
    await this.findUserById.execute(data.userId);
    return super.execute(data);
  }
}
