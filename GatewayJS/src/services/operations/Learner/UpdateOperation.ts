import { ObjectId, WithId } from "mongodb";
import { Learner } from "../../../models/Learner";
import UpdateOperation from "../UpdateOperation";
import { User } from "../../../models/User";
import FindByIdOperation from "../FindByIdOperation";

export default class UpdateLearnerOperation extends UpdateOperation<Learner> {
	private findUserById: FindByIdOperation<User> = new FindByIdOperation<User>(this.dbConnection, "user");
	async execute(data: Partial<Learner> & { _id: ObjectId; }): Promise<WithId<Learner>> {
		await this.findUserById.execute(data.userId);
		return super.execute(data);
	}
}