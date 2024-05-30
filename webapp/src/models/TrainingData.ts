import { faker } from "@faker-js/faker";
import { Article } from "./Article";

export type TrainingData = {
	id: string;
	paragraph: string;
	labels: object;
	sourceArticle: Article;
}

export function mockTrainingData(article: Article): TrainingData {
	const trainingData: TrainingData = {
		id: faker.string.uuid(),
		labels: Object.fromEntries(Array(faker.number.int({ min: 3, max: 10 })).fill(undefined).map(() => [faker.lorem.word(), faker.number.float({ min: -1, max: 1 })])),
		paragraph: faker.helpers.arrayElement(article.content),
		sourceArticle: article,
	};
	return trainingData;
}