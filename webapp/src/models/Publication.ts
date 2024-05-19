import { faker } from "@faker-js/faker";
import { Article, mockArticle } from "./Article";

export type Publication = {
	id: string;
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
	articles: Article[];
}

export function mockPublication(): Publication {
	const publication: Publication = {
		id: faker.string.uuid(),
		name: faker.lorem.word(),
		description: faker.lorem.paragraph(),
		url: faker.internet.url(),
		imageUrl: faker.image.avatar(),
		articles: [],
	};
	publication.articles = Array<Publication | undefined>(10).fill(undefined).map(() => mockArticle(publication));
	return publication;
}