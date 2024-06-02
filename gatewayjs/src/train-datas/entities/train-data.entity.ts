import { Article, TrainData as PrismaTrainData } from "@prisma/client";

export type TrainData = PrismaTrainData & {
	sourceArticle: Article;
};