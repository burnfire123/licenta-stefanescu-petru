import { Crawler } from "@/models/Crawler";
import { createContext } from "react";

export type CrawlerContextType = {
	current?: Crawler;
	list?: Crawler[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
};
export const CrawlerContext = createContext<CrawlerContextType | undefined>(undefined);