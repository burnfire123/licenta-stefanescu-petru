import { faker } from "@faker-js/faker";
import { Article, mockArticle } from "./Article";
import { Crawler } from "./Crawler";

export type Publication = {
	id: string;
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
	articles: Article[];
	Crawler?: Crawler;
}

export function mockPublication(crawler: Crawler): Publication {
	const publication: Publication = {
		id: faker.string.uuid(),
		name: faker.company.name(),
		description: faker.lorem.paragraph(),
		url: faker.internet.url(),
		imageUrl: faker.image.avatar(),
		articles: [],
		Crawler: crawler,
	};
	publication.articles = Array<Publication | undefined>(15).fill(undefined).map(() => mockArticle(publication));
	return publication;
}