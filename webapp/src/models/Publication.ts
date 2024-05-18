import { faker } from "@faker-js/faker";

export type Publication = {
	id: string;
	name: string;
	description?: string;
	url: string;
	imageUrl?: string;
}

export function mockPublication(): Publication {
	return {
		id: faker.string.uuid(),
		name: faker.lorem.word(),
		description: faker.lorem.paragraph(),
		url: faker.internet.url(),
		imageUrl: faker.image.avatar(),
	};
}