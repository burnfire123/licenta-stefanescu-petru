import { faker } from "@faker-js/faker";
import { User } from "./User";

export type LearnerStatus = 'offline' | 'idle' | 'waiting_train_data' | 'training';

export type Learner = {
	id: string;
	active: boolean;
	status: LearnerStatus;
	configs: object;
	user: User;
}

export function mockLearner(user: User): Learner {
	const learner: Learner = {
		id: faker.string.uuid(),
		active: faker.datatype.boolean(),
		status: faker.helpers.arrayElement(['offline', 'idle', 'waiting_train_data', 'training']),
		configs: Object.fromEntries(Array(5).fill(undefined).map(() => [faker.lorem.word(), faker.lorem.word()])),
		user,
	};
	return learner;
}