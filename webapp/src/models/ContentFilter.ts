import { faker } from "@faker-js/faker";
import { User } from "./User";

export type ContentFilterType = "exact" | "regex";
export type ContentFilterMatchAction = "reject" | "delete";

export type ContentFilter = {
	id: string
	name?: string
	type: ContentFilterType
	value: string
	matchAction: ContentFilterMatchAction
	usageCounter: number
}

export function mockContentFilter(): ContentFilter {
	const contentFilter: ContentFilter = {
		id: faker.string.uuid(),
		name: faker.datatype.boolean() ? faker.lorem.words() : undefined,
		type: faker.helpers.arrayElement(["exact", "regex"]),
		matchAction: faker.helpers.arrayElement(["delete", "reject"]),
		usageCounter: faker.number.int(5000),
		value: faker.lorem.sentence(),
	};
	return contentFilter;
}