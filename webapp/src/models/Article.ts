import { faker } from "@faker-js/faker";
import { Publication } from "./Publication";

export type Article = {
	id: string;
	name: string;
	description?: string;
	url: string;
	content: string[];
	publication: Publication;
}

export function mockArticle(publication: Publication): Article {
	return {
		id: faker.string.uuid(),
		name: faker.lorem.word(),
		description: faker.lorem.paragraph(),
		url: faker.internet.url(),
		content: faker.lorem.sentences().split(". "),
		publication,
	};
}