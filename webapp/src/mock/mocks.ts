import { Crawler, mockCrawler } from "@/models/Crawler";

export const crawlers = Array<Crawler | undefined>(10).fill(undefined).map(() => mockCrawler());
export const publications = crawlers.map(c => c.publications).flat();
export const articles = publications.map(p => p.articles).flat();