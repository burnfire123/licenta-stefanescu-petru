// import { ContentFilter, mockContentFilter } from "@/models/ContentFilter";
// import { mockTrainingData, TrainingData } from "@/models/TrainingData";
// import { mockUser, User } from "@/models/User";
// import { faker } from "@faker-js/faker";

// export const users = Array<User | undefined>(5).fill(undefined).map(() => mockUser());
// export const crawlers = users.map(u => u.crawlers).flat();
// export const learners = users.map(u => u.learners).flat();
// export const publications = crawlers.map(c => c.publications).flat();
// export const articles = publications.map(p => p.articles).flat();
// export const contentFilters = Array<ContentFilter | undefined>(25).fill(undefined).map(() => mockContentFilter());
// export const trainingData = Array<TrainingData>();

// for (const article of articles) {
// 	for (let i = 0; i < faker.number.int(5); i++) {
// 		trainingData.push(mockTrainingData(article));
// 	}
// }