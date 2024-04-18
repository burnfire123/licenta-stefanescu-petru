import { Crawler as PrismaCrawler, User } from "@prisma/client";

export type Crawler = PrismaCrawler & {
	User: User;
};