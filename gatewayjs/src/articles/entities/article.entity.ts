import { Article as PrismaArticle, Publication, RejectedContent } from "@prisma/client";

export type Article = PrismaArticle & {
	rejectedContent: RejectedContent[],
	Publication: Publication,
};