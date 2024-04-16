import { ContentFilter as PrismaContentFilter, RejectedContent } from "@prisma/client";

export type ContentFilter = PrismaContentFilter & {
	rejectedContent: RejectedContent[],
};