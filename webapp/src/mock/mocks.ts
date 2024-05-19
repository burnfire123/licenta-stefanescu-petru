import { mockPublication, Publication } from "@/models/Publication";

export const publications = Array<Publication | undefined>(10).fill(undefined).map(() => mockPublication());
export const articles = publications.map(p => p.articles).flat();