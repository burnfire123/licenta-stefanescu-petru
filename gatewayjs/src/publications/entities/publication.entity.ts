import { Crawler, Publication as PrismaPublication } from "@prisma/client";
import { Article } from "@prisma/client";

export type Publication = PrismaPublication & {
	articles: Article[],
	Crawler: Crawler,
};