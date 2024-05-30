import { CreatePublicationDto } from "@/dtos/CreatePublicationDto";
import { UpdatePublicationDto } from "@/dtos/UpdatePublicationDto";
import { Publication } from "@/models/Publication";
import { createContext } from "react";

export type PublicationContextType = {
	current?: Publication;
	list?: Publication[];
	getAll(): Promise<void>;
	findById(id: string): Promise<void>;
	delete(id: string): Promise<void>;
	create(data: CreatePublicationDto): Promise<void>;
	update(data: UpdatePublicationDto): Promise<void>;
	isLoading: boolean;
};
export const PublicationContext = createContext<PublicationContextType | undefined>(undefined);