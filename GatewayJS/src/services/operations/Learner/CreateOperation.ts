import { WithId } from "mongodb";
import { Learner } from "../../../models/Learner";
import CreateOperation from "../CreateOperation";
import FindByIdOperation from "../FindByIdOperation";
import { User } from "../../../models/User";

export default class CreateLearnerOperation extends CreateOperation<Learner> {
	private findUserById: FindByIdOperation<User> = new FindByIdOperation<User>(this.dbConnection, "user");
	async execute(data: Partial<Learner>): Promise<WithId<Learner>> {
		await this.findUserById.execute(data.userId);
		return super.execute(data);
	}
}