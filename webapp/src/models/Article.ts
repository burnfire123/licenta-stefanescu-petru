import { faker } from "@faker-js/faker";
import { Publication } from "./Publication";

export type Article = {
	id: string;
	name: string;
	description?: string;
	url: string;
	content: string[];
	publication: Publication;
	sentencesCount: number;
}

export function mockArticle(publication: Publication): Article {
	const content = faker.lorem.sentences().split(". ");
	return {
		id: faker.string.uuid(),
		name: faker.lorem.sentence(),
		description: faker.lorem.paragraph(),
		url: faker.internet.url(),
		content,
		sentencesCount: content.length,
		publication,
	};
}