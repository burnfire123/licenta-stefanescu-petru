import { mockUser, User } from "@/models/User";

export const users = Array<User | undefined>(5).fill(undefined).map(() => mockUser());
export const crawlers = users.map(u => u.crawlers).flat();
export const publications = crawlers.map(c => c.publications).flat();
export const articles = publications.map(p => p.articles).flat();