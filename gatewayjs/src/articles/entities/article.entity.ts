import { Article as PrismaArticle, Publication, RejectedContent, TrainData } from "@prisma/client";

export type Article = PrismaArticle & {
	rejectedContent: RejectedContent[],
	Publication: Publication,
	trainingData: TrainData[],
};

export function splitArticleContent(content: string) {
	return content.split(". ");
}

export function joinArticleContent(contents: string[]) {
	return contents.join(". ");
}