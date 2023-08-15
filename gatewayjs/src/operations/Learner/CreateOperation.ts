import { WithId } from "mongodb";
import { WithCurrentUser } from "src/models/BasicEntity";
import { Learner } from "src/models/Learner";
import { User } from "src/models/User";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";

type IInput = WithCurrentUser<Learner>;
type IOutput = Learner;

export default class CreateLearnerOperation extends CreateOperation<
  IInput,
  IOutput
> {
  private findUserById: FindByIdOperation<User> = new FindByIdOperation<User>(
    this.dbConnection,
    "user",
  );
  async execute(data: Partial<IInput>): Promise<WithId<IOutput>> {
    if (data?.currentUser) {
      data.userId = data.currentUser._id;
    }
    await this.findUserById.execute(data.userId);
    return super.execute(data);
  }
}
