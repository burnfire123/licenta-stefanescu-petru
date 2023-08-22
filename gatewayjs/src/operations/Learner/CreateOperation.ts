import { WithId } from "src/src/models/WithId";
import { WithCurrentUser } from "../../models/BasicEntity";
import { Learner } from "../../models/Learner";
import { User } from "../../models/User";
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
    await this.findUserById.execute(data.userId.toString());
    return super.execute(data);
  }
}
