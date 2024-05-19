import { faker } from "@faker-js/faker";
import { mockPublication, Publication } from "./Publication";
import { Crawler, mockCrawler } from "./Crawler";

export type User = {
	id: string;
	firstName: string;
	lastName: string;
	username: string;
	crawlers: Crawler[];
}

export function mockUser(): User {
	const user: User = {
		id: faker.string.uuid(),
		firstName: faker.person.firstName(),
		lastName: faker.person.lastName(),
		username: faker.internet.userName(),
		crawlers: []
	};
	user.crawlers = Array(5).fill(undefined).map(() => mockCrawler(user));
	return user;
}