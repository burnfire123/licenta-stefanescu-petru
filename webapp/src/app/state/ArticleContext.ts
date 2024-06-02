import { CreateArticleDto } from "@/dtos/CreateArticleDto";
import { SearchContentDto } from "@/dtos/SearchContentDto";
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
	searchContent(data: SearchContentDto): Promise<void>;
};
export const ArticleContext = createContext<ArticleContextType | undefined>(undefined);