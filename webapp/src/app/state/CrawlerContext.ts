import { CreateCrawlerDto } from "@/dtos/CreateCrawlerDto";
import { UpdateCrawlerDto } from "@/dtos/UpdateCrawlerDto";
import { Crawler } from "@/models/Crawler";
import { createContext } from "react";

export type CrawlerContextType = {
	current?: Crawler;
	list?: Crawler[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreateCrawlerDto): Promise<void>;
	update(data: UpdateCrawlerDto): Promise<void>;
	isLoading: boolean;
};
export const CrawlerContext = createContext<CrawlerContextType | undefined>(undefined);