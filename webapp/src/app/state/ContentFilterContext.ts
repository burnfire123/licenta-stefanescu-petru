import { CreateContentFilterDto } from "@/dtos/CreateContentFilterDto";
import { UpdateContentFilterDto } from "@/dtos/UpdateContentFilterDto";
import { ContentFilter } from "@/models/ContentFilter";
import { createContext } from "react";

export type ContentFilterContextType = {
	current?: ContentFilter;
	list?: ContentFilter[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreateContentFilterDto): Promise<void>;
	update(data: UpdateContentFilterDto): Promise<void>;
	isLoading: boolean;
};
export const ContentFilterContext = createContext<ContentFilterContextType | undefined>(undefined);