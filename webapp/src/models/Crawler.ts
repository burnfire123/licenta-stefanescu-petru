import { faker } from "@faker-js/faker";
import { Article, mockArticle } from "./Article";
import { mockPublication, Publication } from "./Publication";

export type Crawler = {
	id: string;
	type: string;
	active: boolean;
	configs: object;
	publications: Publication[];
}

export function mockCrawler(): Crawler {
	const crawler: Crawler = {
		id: faker.string.uuid(),
		type: faker.lorem.word(),
		active: faker.datatype.boolean(),
		configs: Object.fromEntries(Array(5).fill(undefined).map(() => [faker.lorem.word(), faker.lorem.word()])),
		publications: [],
	};
	crawler.publications = Array(20).fill(undefined).map(() => mockPublication(crawler));
	return crawler;
}