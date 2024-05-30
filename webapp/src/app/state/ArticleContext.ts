import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { UpdateArticleDto } from "@/dtos/UpdateArticleDto";
import { Article } from "@/models/Article";
import { createContext } from "react";

export type ArticleContextType = {
	current?: Article;
	list?: Article[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreateArticleDto): Promise<void>;
	update(data: UpdateArticleDto): Promise<void>;
	isLoading: boolean;
};
export const ArticleContext = createContext<ArticleContextType | undefined>(undefined);