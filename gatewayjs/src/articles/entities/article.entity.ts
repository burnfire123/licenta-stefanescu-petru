import { Article as PrismaArticle, Publication, RejectedContent, TrainData } from "@prisma/client";

export type Article = PrismaArticle & {
	rejectedContent: RejectedContent[],
	Publication: Publication,
	trainingData: TrainData[],
};