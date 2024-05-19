import { ContentFilter, mockContentFilter } from "@/models/ContentFilter";
import { mockUser, User } from "@/models/User";

export const users = Array<User | undefined>(5).fill(undefined).map(() => mockUser());
export const crawlers = users.map(u => u.crawlers).flat();
export const publications = crawlers.map(c => c.publications).flat();
export const articles = publications.map(p => p.articles).flat();
export const contentFilters = Array<ContentFilter | undefined>(25).fill(undefined).map(() => mockContentFilter());