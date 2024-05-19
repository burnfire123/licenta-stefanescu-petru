import { faker } from "@faker-js/faker";
import { mockPublication, Publication } from "./Publication";
import { User } from "./User";

export type Crawler = {
	id: string;
	type: string;
	active: boolean;
	configs: object;
	publications: Publication[];
	user: User;
}

export function mockCrawler(user: User): Crawler {
	const crawler: Crawler = {
		id: faker.string.uuid(),
		type: faker.lorem.word(),
		active: faker.datatype.boolean(),
		configs: Object.fromEntries(Array(5).fill(undefined).map(() => [faker.lorem.word(), faker.lorem.word()])),
		publications: [],
		user,
	};
	crawler.publications = Array(5).fill(undefined).map(() => mockPublication(crawler));
	return crawler;
}