import { faker } from "@faker-js/faker";
import { mockPublication, Publication } from "./Publication";
import { Crawler, mockCrawler } from "./Crawler";
import { Learner, mockLearner } from "./Learner";

export type User = {
	id: string;
	firstName: string;
	lastName: string;
	username: string;
	crawlers: Crawler[];
	learners: Learner[];
}

export function mockUser(): User {
	const user: User = {
		id: faker.string.uuid(),
		firstName: faker.person.firstName(),
		lastName: faker.person.lastName(),
		username: faker.internet.userName(),
		crawlers: [],
		learners: []
	};
	user.crawlers = Array(faker.number.int(5)).fill(undefined).map(() => mockCrawler(user));
	user.learners = Array(faker.number.int(15)).fill(undefined).map(() => mockLearner(user));
	return user;
}