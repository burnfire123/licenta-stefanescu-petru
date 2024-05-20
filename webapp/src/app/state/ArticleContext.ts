import { Article } from "@/models/Article";
import { createContext } from "react";

export type ArticleContextType = {
	current?: Article;
	list?: Article[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
};
export const ArticleContext = createContext<ArticleContextType | undefined>(undefined);