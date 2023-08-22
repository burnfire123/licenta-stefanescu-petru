import UpdateOperation from "../UpdateOperation";
import FindByIdOperation from "../FindByIdOperation";
import { WithCurrentUser } from "../../models/BasicEntity";
import { Learner } from "../../models/Learner";
import { User } from "../../models/User";
import { WithId } from "src/src/models/WithId";

export default class UpdateLearnerOperation extends UpdateOperation<Learner> {
  private findUserById: FindByIdOperation<User> = new FindByIdOperation<User>(
    this.dbConnection,
    "user",
  );
  async execute(
    data: WithId<Partial<WithCurrentUser<Learner>>>,
  ): Promise<WithId<Learner>> {
    if (data?.currentUser) {
      data.userId = data.currentUser._id;
    }
    await this.findUserById.execute(data.userId.toString());
    return super.execute(data);
  }
}
