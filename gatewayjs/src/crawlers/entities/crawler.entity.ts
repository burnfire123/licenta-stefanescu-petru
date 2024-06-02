import { Crawler as PrismaCrawler, Publication, User } from "@prisma/client";

export type Crawler = PrismaCrawler & {
	User: User;
	publications: Publication[];
};