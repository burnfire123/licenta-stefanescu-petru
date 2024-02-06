import { User } from "./User";
import { Id } from "./WithId";

export interface Learner extends Id {
	active: boolean,
	user: User,
	status: string,
}